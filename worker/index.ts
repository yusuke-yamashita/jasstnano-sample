interface WorkerEnv extends Env {
  BASIC_AUTH_USER?: string;
  BASIC_AUTH_PASSWORD?: string;
}

const SECURITY_HEADERS: Record<string, string> = {
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

async function timingSafeEqualString(provided: string, expected: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [providedHash, expectedHash] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(provided)),
    crypto.subtle.digest('SHA-256', encoder.encode(expected)),
  ]);
  return crypto.subtle.timingSafeEqual(providedHash, expectedHash);
}

function parseBasicAuthHeader(headerValue: string | null): { user: string; pass: string } | null {
  if (!headerValue) return null;
  const match = /^Basic\s+([A-Za-z0-9+/=]+)$/.exec(headerValue.trim());
  if (!match) return null;

  let decoded: string;
  try {
    const binary = atob(match[1]);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return null;
  }

  const sepIdx = decoded.indexOf(':');
  if (sepIdx === -1) return null;

  return {
    user: decoded.slice(0, sepIdx),
    pass: decoded.slice(sepIdx + 1),
  };
}

function unauthorizedResponse(): Response {
  return new Response('Authentication required.\n', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="JaSST nano Preview", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      ...SECURITY_HEADERS,
    },
  });
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    try {
      const expectedPassword = env.BASIC_AUTH_PASSWORD;
      const expectedUser = env.BASIC_AUTH_USER || 'jasstnano';

      // Fail closed if secret is not configured
      if (!expectedPassword) {
        console.error(JSON.stringify({ event: 'missing_basic_auth_password' }));
        return new Response('Service temporarily unavailable.\n', {
          status: 503,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
            ...SECURITY_HEADERS,
          },
        });
      }

      const creds = parseBasicAuthHeader(request.headers.get('Authorization'));
      if (!creds) {
        return unauthorizedResponse();
      }

      const [userOk, passOk] = await Promise.all([
        timingSafeEqualString(creds.user, expectedUser),
        timingSafeEqualString(creds.pass, expectedPassword),
      ]);

      if (!userOk || !passOk) {
        return unauthorizedResponse();
      }

      const assetResponse = await env.ASSETS.fetch(request);
      const headers = new Headers(assetResponse.headers);
      for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
        headers.set(key, value);
      }
      headers.set('Cache-Control', 'private, no-store');

      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    } catch (err) {
      console.error(
        JSON.stringify({
          event: 'unhandled_worker_error',
          error: err instanceof Error ? err.message : 'Unknown error',
        }),
      );
      return new Response('Internal server error.\n', {
        status: 500,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-store',
          ...SECURITY_HEADERS,
        },
      });
    }
  },
} satisfies ExportedHandler<WorkerEnv>;

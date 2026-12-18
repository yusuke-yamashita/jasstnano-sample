export const SITE = {
  name: 'JaSST nano',
  tagline: '～それは小さな小さな、最も発表のハードルの低いJaSSTです。',
  description:
    'JaSST nanoは、誰でも気軽にソフトウェアテスト・QA・品質についてトークできる小さな小さなJaSSTです。毎月第3火曜日19:30から1時間、オンライン開催。',
  connpassUrl: 'https://jasst-nano.connpass.com/',
  hashtag: '#jasstnano',
  schedule: '毎月 第3火曜日 19:30〜20:30（オンライン）',
};

export interface NavItem {
  label: string;
  shortLabel?: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'ホーム', href: '/' },
  { label: '開催履歴', href: '/history/' },
  { label: '申込～発表までのフロー', shortLabel: '申込〜発表フロー', href: '/flow/' },
  { label: 'Q&A', href: '/qa/' },
  { label: 'JaSST nanoお世話係', shortLabel: 'お世話係', href: '/organizers/' },
  { label: 'お問い合わせ', href: '/contact/' },
];

export interface Organizer {
  name: string;
  affiliation?: string;
  contactLabel?: string;
  contactUrl?: string;
  contactType?: 'x' | 'note';
}

export const ORGANIZERS_2ND: Organizer[] = [
  {
    name: '安達 賢二 きたのしろくま',
    affiliation: 'Software Quasol',
    contactLabel: '@kitanosirokuma',
    contactUrl: 'https://twitter.com/kitanosirokuma',
    contactType: 'x',
  },
  {
    name: 'しらみ',
    contactLabel: '@a_shirami',
    contactUrl: 'https://twitter.com/a_shirami',
    contactType: 'x',
  },
  {
    name: 'いこ（ICO）',
    contactLabel: '@ico_penjelly',
    contactUrl: 'https://twitter.com/ico_penjelly',
    contactType: 'x',
  },
  {
    name: 'そうすけ',
    contactLabel: '@sousuke_panda',
    contactUrl: 'https://twitter.com/sousuke_panda',
    contactType: 'x',
  },
  {
    name: 'ハシカズ',
    affiliation: '株式会社bubo',
    contactLabel: '@Hashi_Kazu_bb',
    contactUrl: 'https://x.com/hashi_kazu_bb',
    contactType: 'x',
  },
  {
    name: 'TAKASE',
    contactLabel: '@Takase_QA',
    contactUrl: 'https://x.com/Takase_QA',
    contactType: 'x',
  },
  {
    name: 'やまずん',
    affiliation: 'testingOsaka',
    contactLabel: '@55_ymzn',
    contactUrl: 'https://x.com/55_ymzn',
    contactType: 'x',
  },
  {
    name: 'まこっちゃん',
    contactLabel: '@makotookano',
    contactUrl: 'https://x.com/makotookano',
    contactType: 'x',
  },
  {
    name: '簪',
    contactLabel: '@kanza4_qa',
    contactUrl: 'https://x.com/kanza4_qa',
    contactType: 'x',
  },
  {
    name: 'yuden',
    contactLabel: '@ydn_',
    contactUrl: 'https://note.com/ydn_',
    contactType: 'note',
  },
];

export const ORGANIZERS_1ST_LEGEND: Organizer[] = [
  {
    name: '朱峰 錦司 a.k.a. きんぢ',
    affiliation: '株式会社ベリサーブ',
    contactLabel: '@kjstylepp',
    contactUrl: 'https://twitter.com/kjstylepp',
    contactType: 'x',
  },
  {
    name: '安達 賢二 きたのしろくま',
    affiliation: 'Software Quasol',
    contactLabel: '@kitanosirokuma',
    contactUrl: 'https://twitter.com/kitanosirokuma',
    contactType: 'x',
  },
  {
    name: '川﨑 久美 かわくみ',
    contactLabel: '@plateful_',
    contactUrl: 'https://twitter.com/plateful_',
    contactType: 'x',
  },
  {
    name: 'しらみ',
    contactLabel: '@a_shirami',
    contactUrl: 'https://twitter.com/a_shirami',
    contactType: 'x',
  },
  {
    name: 'しなもか',
    contactLabel: '@moka11241021',
    contactUrl: 'https://twitter.com/moka11241021',
    contactType: 'x',
  },
  {
    name: '西 康晴',
  },
  {
    name: '池田 暁',
    affiliation: 'クオリティアーツ',
    contactLabel: '@ikedon0505',
    contactUrl: 'https://twitter.com/ikedon0505',
    contactType: 'x',
  },
  {
    name: 'あべみ',
    contactLabel: '@cats0830v',
    contactUrl: 'https://twitter.com/cats0830v',
    contactType: 'x',
  },
  {
    name: 'ひでちん',
    contactLabel: '@hide_ramen_san',
    contactUrl: 'https://twitter.com/hide_ramen_san',
    contactType: 'x',
  },
  {
    name: 'Tetsuo Ogawa',
  },
  {
    name: '代慶　真',
    contactLabel: '@real_waste_',
    contactUrl: 'https://twitter.com/real_waste_?s=20',
    contactType: 'x',
  },
  {
    name: 'いこ（ICO）',
    contactLabel: '@ico_penjelly',
    contactUrl: 'https://twitter.com/ico_penjelly',
    contactType: 'x',
  },
  {
    name: 'そうすけ',
    contactLabel: '@sousuke_panda',
    contactUrl: 'https://twitter.com/sousuke_panda',
    contactType: 'x',
  },
  {
    name: 'ハシカズ',
    affiliation: '株式会社bubo',
    contactLabel: '@Hashi_Kazu_bb',
    contactUrl: 'https://x.com/hashi_kazu_bb',
    contactType: 'x',
  },
  {
    name: 'TAKASE',
    contactLabel: '@Takase_QA',
    contactUrl: 'https://x.com/Takase_QA',
    contactType: 'x',
  },
  {
    name: 'やまずん',
    affiliation: 'testing.osaka',
    contactLabel: '@55_ymzn',
    contactUrl: 'https://x.com/55_ymzn',
    contactType: 'x',
  },
  {
    name: 'まこっちゃん',
    contactLabel: '@makotookano',
    contactUrl: 'https://x.com/makotookano',
    contactType: 'x',
  },
  {
    name: '簪',
    contactLabel: '@kanza4_qa',
    contactUrl: 'https://x.com/kanza4_qa',
    contactType: 'x',
  },
  {
    name: 'yuden',
    contactLabel: '@ydn_',
    contactUrl: 'https://note.com/ydn_',
    contactType: 'note',
  },
];

export interface QAItem {
  question: string;
  paragraphs: Array<{
    text: string;
    bold?: boolean;
    note?: boolean;
    link?: { label: string; href: string; before: string; after: string };
  }>;
}

export interface QACategory {
  id: string;
  title: string;
  accent: 'teal' | 'sky' | 'amber' | 'pink' | 'violet';
  items: QAItem[];
}

export const QA_CATEGORIES: QACategory[] = [
  {
    id: 'content',
    title: '発表内容について',
    accent: 'teal',
    items: [
      {
        question: 'どんな内容はNGですか？',
        paragraphs: [
          {
            text: 'テーマはソフトウェアのテストやQA、品質に関することなら何でも構いません。',
          },
          {
            text: 'レベルとか質とかは関係ありません。話したい人が話したいだけ話す、という趣旨です。',
          },
          {
            text: '',
            link: {
              before: 'ツールベンダや第三者検証会社など商売っ気のある方は、申し込みの前に',
              label: 'ホーム「技術的に価値ある内容」',
              href: '/#technically-valuable',
              after: 'をお読みください。',
            },
          },
        ],
      },
      {
        question: 'タイトルまで決まっていないのですが仮でもいいですか？',
        paragraphs: [
          {
            text: '多くの方が「テーマ名（仮）」などでお申込みされています(^_^)',
          },
        ],
      },
      {
        question: '申し込んだ後にタイトルが決まった・変わった場合は連絡が必要ですか？',
        paragraphs: [
          {
            text: '任意です。お申込み内容をconnpassのアジェンダに掲載しますので、それを変更したい場合は再度connpassのお問い合わせフォームからご連絡いただければ修正します。',
          },
          {
            text: '（connpassへの反映は数日かかることがございます。）',
            note: true,
          },
        ],
      },
      {
        question: '事前レビューはありますか？',
        paragraphs: [
          {
            text: 'ありません。',
          },
        ],
      },
      {
        question: '日本語以外での発表は可能ですか？',
        paragraphs: [
          {
            text: '音声、資料共に日本語以外でも発表可能です。',
          },
          {
            text: 'ただし、調整によっては次々回以降のJaSSTnanoでの発表に変更いただけないかお願いさせていただく場合がございます。予めご承知おきください。',
            bold: true,
          },
          {
            text: 'また、音声の通訳や資料の翻訳などが欲しい場合はご自身でご準備ください。',
          },
          {
            text: '※Teamsウェビナーの字幕について、自動翻訳の対応ができない場合がございます。可能であれば発表者側で通訳や翻訳を用意するか、リアルタイムで翻訳できるサービスなどを使ってそれを登壇中表示するようにしていただけますと幸いです。他にもご依頼があれば、できる範囲でお手伝いしますのでご相談ください。',
            note: true,
          },
        ],
      },
    ],
  },
  {
    id: 'duration',
    title: '発表時間について',
    accent: 'sky',
    items: [
      {
        question: '申込時間の制限や決まりはありますか？',
        paragraphs: [
          {
            text: '5分から60分まで好きな時間で申し込んでください。',
          },
        ],
      },
      {
        question: '申し込んだ後に伸びそうとなった場合はどのように連絡すればいいですか？',
        paragraphs: [
          {
            text: 'connpassのお問い合わせフォームからご連絡ください。',
          },
        ],
      },
      {
        question: '当日、申し込んだ時間を過ぎた場合は警告がありますか？',
        paragraphs: [
          {
            text: 'ベルは慣らしませんので、発表者ご自身で管理いただきますようお願いいたします。多少の短縮・延長はお気になさらず(^_^)',
          },
        ],
      },
    ],
  },
  {
    id: 'order',
    title: '発表順について',
    accent: 'amber',
    items: [
      {
        question: '発表順を指定することはできますか？',
        paragraphs: [
          {
            text: 'できればご遠慮ください。基本的に発表順はお申込みの先着順ですので、お申込み時期により調整くださればと思います。',
          },
          {
            text: 'なお、運営側の判断で順番を調整させていただくこともありますのでご了承ください。',
          },
        ],
      },
    ],
  },
  {
    id: 'cancel',
    title: 'キャンセルについて',
    accent: 'pink',
    items: [
      {
        question: '発表できなくなった場合はどのように連絡すればいいですか？',
        paragraphs: [
          {
            text: 'connpassのお問い合わせフォームからご連絡ください。',
          },
        ],
      },
    ],
  },
  {
    id: 'after',
    title: 'その他（発表後）',
    accent: 'violet',
    items: [
      {
        question: '「これまでの開催履歴」に発表資料のリンクが貼られていないのですが？',
        paragraphs: [
          {
            text: 'お世話係で気づいた範囲でリンクを貼っています。(Xのハッシュタグ #jasstnano をつけて投稿いただくと気づきやすいです)',
          },
          {
            text: '登壇者の方でもしリンクを貼ってほしい方がいましたら、お世話係やJaSSTnanoのX公式アカウントまでお声掛けください。',
          },
        ],
      },
      {
        question: 'アーカイブ動画はいつ公開されますか？',
        paragraphs: [
          {
            text: 'お世話係で編集が終わり次第、順次公開しています。（作業に時間がかかるため、気長にお待ちください）',
          },
          {
            text: '※公開時に直接登壇者の方にご連絡は行っておりません。X公式アカウントでお知らせしていますので、そちらをご確認ください。',
            note: true,
          },
        ],
      },
    ],
  },
];

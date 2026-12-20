/** color は [ライト, ダーク] の順。背景とのコントラストを確保するため別々に指定する */
export const aliases: { name: string; color: [light: string, dark: string] }[] = [
  { name: "laminne", color: ["#ca244d", "#ff949d"] },
  { name: "laminne33569", color: ["#8145b5", "#d19dff"] },
  { name: "Tatsuto Yamamoto", color: ["#0d74ce", "#70b8ff"] },
  { name: "Tatsuto C. YAMAMOTO", color: ["#00749e", "#4ccce6"] },
  { name: "Cotori Yamamoto", color: ["#ab6400", "#ffca16"] },
];

/** 初期表示する aliases の添字 */
export const initialAlias = 2;

export const aboutMe: { label: string; value: string; url?: string }[] = [
  { label: "Age", value: "22" },
  { label: "Birthplace", value: "広島県広島市" },
  { label: "Residential Area", value: "京都府京都市" },
  {
    label: "Working at",
    value: "株式会社 はてな",
    url: "https://www.hatena.co.jp/",
  },
  {
    label: "Programming Languages",
    value: "TypeScript(フロントエンド/バックエンド), Go, Kotlin",
  },
];

export const socialAccounts: {
  service: string;
  accountName: string;
  url: string;
}[] = [
  {
    service: "X",
    accountName: "@laminne33",
    url: "https://twitter.com/laminne33",
  },
  {
    service: "GitHub",
    accountName: "@laminne",
    url: "https://github.com/laminne",
  },
  {
    service: "Facebook",
    accountName: "@tatsuto.yamamoto.3",
    url: "https://www.facebook.com/tatsuto.yamamoto.3",
  },
  {
    service: "Keybase",
    accountName: "@laminne33569",
    url: "https://keybase.io/laminne33569",
  },
  {
    service: "Fediverse",
    accountName: "@la@mi.growthers.dev",
    url: "https://mi.growthers.dev/@la",
  },
  {
    service: "はてな",
    accountName: "id:laminne",
    url: "https://profile.hatena.ne.jp/laminne/",
  },
];

export const projects: {
  name: string;
  url: string;
  period: string;
  description: string;
}[] = [
  {
    name: "pulsate-dev/pulsate",
    url: "https://github.com/pulsate-dev/pulsate",
    period: "2023.9-",
    description:
      "新しいソーシャルメディア",
  },
  {
    name: "poporonnet/kcmsx",
    url: "https://github.com/poporonnet/kcmsx",
    period: "2024.12-",
    description:
      "ご当地こどもロボコン 大会運営支援システム",
  },
];

export const attraction = {
  name: '青梅鉄道公園',
  alternateName: 'Ome Railway Park',
  tagline: '坂の上で出会う、中央線と青梅線の記憶。',
  summary:
    '1962年に開園した鉄道車両展示の公園。2026年春にリニューアルし、実物車両、デジタル展示、0系新幹線、D51、ED16などを、青梅の丘の風景とともに楽しめます。',
  address: {
    postalCode: '198-0041',
    region: '東京都',
    locality: '青梅市',
    street: '勝沼2丁目155',
    formatted: '〒198-0041 東京都青梅市勝沼2丁目155',
  },
  phone: '0428-22-4678',
  geo: {
    latitude: 35.7924974,
    longitude: 139.2633426,
  },
  openingHoursText: '10:00〜16:00',
  closedText: '毎週火曜日・年末年始',
  openingDays: ['月', '水', '木', '金', '土', '日'],
  admission: [
    { label: '大人', price: '500円' },
    { label: '小学生', price: '200円' },
    { label: '3歳以上〜未就学児', price: '100円' },
  ],
  rating: {
    value: 4.0,
    count: 195,
    source: '旅行口コミサイト掲載の公開情報',
  },
  parking: '専用駐車場なし。公共交通機関の利用を推奨。車の場合は永山公園駐車場や青梅駅周辺のコインパーキングを現地表示で確認。',
};

export const mapEmbedSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3236.302865638149!2d139.2633426!3d35.7924974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6019246acfa65a5b%3A0xbe4e3e8a8f8db070!2z6Z2S5qKF6ZOB6YGT5YWs5Zut!5e0!3m2!1sja!2sjp!4v1785416028867!5m2!1sja!2sjp';

export const navItems = [
  { href: '/', label: 'ホーム' },
  { href: '/access/', label: '交通' },
  { href: '/tickets/', label: '料金' },
  { href: '/food/', label: '周辺グルメ' },
  { href: '/nearby/', label: '周辺散策' },
  { href: '/itinerary/', label: '行程リスト' },
  { href: '/card/', label: '記念カード' },
  { href: '/faq/', label: 'FAQ' },
];

export const highlights = [
  {
    id: 'shinkansen-0-series',
    title: '0系新幹線を近くで見る',
    text: '丸い先頭部と青いライン。屋外展示ならではの存在感をじっくり味わえます。',
    image: '/images/shinkansen-0-series.webp',
  },
  {
    id: 'd51-steam',
    title: 'D51と蒸気機関車の迫力',
    text: '黒い車体、車輪、配管の細部まで観察しやすく、親子の鉄道学習にも向いています。',
    image: '/images/d51-steam.webp',
  },
  {
    id: 'ed16-electric',
    title: 'ED16など歴史車両の展示',
    text: '青梅・中央線沿線の記憶に触れながら、時代ごとの鉄道デザインを見比べられます。',
    image: '/images/ed16-electric.webp',
  },
];

export const accessSteps = [
  {
    title: '電車で行く',
    detail:
      'JR青梅線「青梅駅」から徒歩約15分。駅前から勝沼方面へ進み、最後は坂道を上るルートです。歩きやすい靴がおすすめです。',
  },
  {
    title: '都心からの目安',
    detail:
      '新宿方面からは中央線・青梅線を乗り継ぎ、青梅駅へ。立川から青梅までは青梅線でアクセスできます。',
  },
  {
    title: 'ベビーカー・小さなお子さま連れ',
    detail:
      '園内外に坂があります。時間に余裕を持ち、雨の日は足元に注意してください。館内には休憩スペースやベビー対応設備があります。',
  },
  {
    title: '車で行く場合',
    detail:
      '園専用駐車場はありません。永山公園駐車場や青梅駅周辺の時間貸し駐車場を候補にし、満車時の代替も考えておくと安心です。',
  },
];

export const foodSpots = [
  {
    id: 'natsueno-tobira',
    name: '夏への扉',
    type: '古民家カフェ・カレー・ケーキ',
    area: '青梅駅周辺',
    note: '線路の音が聞こえる落ち着いたカフェ。玄米カレーやケーキをゆっくり味わいたい日に。',
    walk: '青梅駅から徒歩圏。公園前後の休憩に向く。',
  },
  {
    id: 'mayugura',
    name: '繭蔵',
    type: '蔵のレストラン・野菜ランチ・ギャラリー',
    area: '西分町',
    note: '石蔵を活かした空間で、地元野菜を使ったランチやカフェ時間を楽しめます。',
    walk: '青梅駅・東青梅駅の中間エリア。散策と組み合わせやすい。',
  },
  {
    id: 'ome-station-snack',
    name: '青梅駅周辺の軽食・売店',
    type: 'テイクアウト・飲み物',
    area: '青梅駅前',
    note: '園内に食事店はないため、飲み物や軽食は駅周辺で先に用意しておくと安心です。',
    walk: '公園へ向かう前の立ち寄りがおすすめ。',
  },
];

export const nearbySpots = [
  {
    id: 'showa-retro',
    name: '昭和レトロ商品博物館',
    type: '昭和レトロ・小さな博物館',
    note: '青梅のレトロ散策と相性がよく、鉄道公園のあとに街歩き気分で立ち寄れます。',
    duration: '30〜45分',
  },
  {
    id: 'tsukumo-tei',
    name: '津雲邸',
    type: '歴史建築・庭・カフェ',
    note: '青梅ゆかりの邸宅を活かした空間。静かな時間を過ごしたい大人旅にも。',
    duration: '30〜60分',
  },
  {
    id: 'kamanofuchi',
    name: '釜の淵公園',
    type: '多摩川沿いの公園',
    note: '川辺の散歩、季節の花、のんびり休憩に。半日コースへ伸ばしたい時に便利です。',
    duration: '45〜90分',
  },
  {
    id: 'baiganji',
    name: '梅岩寺',
    type: '寺院・しだれ桜',
    note: '青梅駅から近い寺院。春はしだれ桜の名所として知られます。',
    duration: '20〜40分',
  },
];

export const recommendedPlans = [
  {
    id: 'family-halfday',
    title: '親子で半日コース',
    stops: ['青梅駅で飲み物を用意', '青梅鉄道公園で展示車両を見る', '大きなすべり台と休憩', '青梅駅周辺で軽食'],
  },
  {
    id: 'retro-walk',
    title: '鉄道＋昭和レトロ散策',
    stops: ['青梅鉄道公園', '昭和レトロ商品博物館', '津雲邸', '青梅駅前のカフェ'],
  },
  {
    id: 'river-ome',
    title: '自然も楽しむ青梅散歩',
    stops: ['青梅鉄道公園', '繭蔵でランチ', '釜の淵公園', '多摩川沿いを散歩'],
  },
];

export const faqs = [
  {
    question: '青梅鉄道公園の営業時間は？',
    answer: '通常は10:00〜16:00です。毎週火曜日と年末年始は休園日です。臨時変更がある場合もあるため、出発前に公式情報や現地案内を確認してください。',
  },
  {
    question: '入園料はいくらですか？',
    answer: '目安は大人500円、小学生200円、3歳以上〜未就学児100円です。券売方法や料金は変更される可能性があります。',
  },
  {
    question: '青梅駅からどれくらい歩きますか？',
    answer: 'JR青梅線「青梅駅」から徒歩約15分です。坂道があるため、小さなお子さま連れや雨の日は少し余裕を見てください。',
  },
  {
    question: '駐車場はありますか？',
    answer: '専用駐車場はありません。車の場合は永山公園駐車場や青梅駅周辺のコインパーキングを候補にし、現地表示を確認してください。',
  },
  {
    question: '園内で食事はできますか？',
    answer: '園内にレストランや売店はありません。自動販売機や休憩スペースを利用し、食事は青梅駅周辺や周辺カフェで予定しておくのがおすすめです。',
  },
  {
    question: 'おすすめの滞在時間は？',
    answer: '展示車両を中心に見るなら約1時間、写真やデジタル展示、休憩も含めてじっくり楽しむなら1.5〜2時間が目安です。',
  },
  {
    question: '記念カード機能で選んだ写真はアップロードされますか？',
    answer: 'アップロードされません。写真、入力した文字、完成画像はブラウザ内のCanvasで処理され、現在の端末内だけで扱われます。',
  },
];

export interface NewsItem {
  id: string
  title: string
  type: 'news' | 'media'
  date: string
  description: string
  link?: string
}

export const news: NewsItem[] = [
  {
    id: '1',
    title: '営業組織の立ち上げから成果まで、一気通貫で支援する新サービスをリリース',
    type: 'news',
    date: '2026-07-01',
    description: '採用から育成、実行支援までを統合した営業支援プログラムがスタート。成果と再現性を両立させます。',
  },
  {
    id: '2',
    title: '「新時代の営業人材育成」Forbes Japan掲載',
    type: 'media',
    date: '2026-06-15',
    description: '代表取締役・本田修平のインタビューが掲載。営業の本質的価値とAI時代における人材育成の在り方について語りました。',
    link: '#',
  },
  {
    id: '3',
    title: '会社設立のお知らせ',
    type: 'news',
    date: '2026-06-01',
    description: '株式会社PROXERA（プロクセラ）が東京・青山にて設立されました。ビジョナリーな営業支援会社として、新しい時代の営業人材育成に取り組みます。',
  },
]

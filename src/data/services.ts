export interface Service {
  id: string
  title: string
  subtitle: string
  description: string
  type: 'corporate' | 'personal'
}

export const services: Service[] = [
  {
    id: '1',
    title: '営業採用支援',
    subtitle: '実務連動型',
    description: '営業人材を育てたい企業向け。採用から育成まで一気通貫でサポート。成果創出できる営業人材を輩出します。',
    type: 'corporate',
  },
  {
    id: '2',
    title: '営業コーチング',
    subtitle: '育成・強化',
    description: '既存営業チームの営業力を高めたい企業向け。成功パターンの言語化から仕組み化まで。再現できる営業組織に。',
    type: 'corporate',
  },
  {
    id: '3',
    title: '営業職特化型転職支援',
    subtitle: '採用・人材紹介',
    description: '営業人材を採用したい企業向け。営業適性と企業文化のマッチングを重視。質の高い営業人材を紹介します。',
    type: 'corporate',
  },
  {
    id: '4',
    title: '営業支援・BPO',
    subtitle: 'リソース補強',
    description: '営業リソースを補いたい企業向け。提案資料作成、初期接触、デジタルマーケティングを一部委託。営業チームが本来の価値発揮に集中できます。',
    type: 'corporate',
  },
  {
    id: '5',
    title: 'SALES ENGINEERING LAB',
    subtitle: '個人向けプログラム',
    description: '営業力を高めたい個人向け。自分の強みを仕事や案件獲得に結びつけるスキルを習得。キャリアの選択肢を増やします。',
    type: 'personal',
  },
]

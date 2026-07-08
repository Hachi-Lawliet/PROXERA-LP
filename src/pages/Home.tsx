import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { caseStudies } from '@/data/caseStudies'
import { news } from '@/data/news'

export function Home() {
  const featuredCases = caseStudies.slice(0, 2)
  const featuredNews = news.slice(0, 2)

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy/5 to-paper">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold mb-8 text-navy leading-tight">
            選べる未来を、<br />つくる。
          </h1>
          <div className="space-y-4 text-lg text-gray mb-12 font-serif">
            <p>強みを、届く力に。</p>
            <p>経験を、再現できる力に。</p>
            <p>未来を変える前進を、ここから。</p>
          </div>
          <Button asChild size="lg" className="mr-4">
            <Link to="/contact">お問い合わせ</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/about">詳しく知る</Link>
          </Button>
        </div>
      </section>

      {/* Mission & Vision Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-6 text-navy">
              Mission
            </h2>
            <p className="text-gray leading-relaxed mb-4 line-clamp-prose">
              個人と組織の可能性を解き放ち、選べる未来を増やす。
            </p>
            <p className="text-sm text-gray/70">
              目の前の課題を解決するだけでなく、その先にある選択肢そのものを増やすことを目指しています。
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-serif font-bold mb-6 text-navy">
              Vision
            </h2>
            <p className="text-gray leading-relaxed mb-4 line-clamp-prose">
              選択と挑戦が報われる日本をつくる。
            </p>
            <p className="text-sm text-gray/70">
              挑戦が成果や成長としてきちんと返ってくる社会を広げていきます。
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="outline">
            <Link to="/about">MISSION・VISIONについて詳しく</Link>
          </Button>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy/3">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-16 text-navy text-center">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { num: '①', label: '量から逃げない', desc: '行動量は、可能性を現実に変える。' },
              { num: '②', label: '成功を言語化する', desc: '再現できる形にしてこそ、価値になる。' },
              { num: '③', label: '相手起点で価値を届ける', desc: '相手の前進に必要なことを、まっすぐ届ける。' },
              { num: '④', label: '実践で磨く', desc: 'やって身につけることを大切にします。' },
              { num: '⑤', label: '自責で前進する', desc: 'できない理由ではなく、できる一歩に目を向ける。' },
              { num: '⑥', label: '明るく貪欲に伸びる', desc: '前向きさと成長意欲を、成果で証明する。' },
            ].map((val) => (
              <Card key={val.num} className="p-6">
                <div className="text-accent-ember font-display text-2xl mb-3">{val.num}</div>
                <h3 className="font-serif font-bold text-lg mb-2 text-navy">{val.label}</h3>
                <p className="text-sm text-gray">{val.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif font-bold mb-16 text-navy text-center">
          Services
        </h2>

        <div className="mb-12">
          <h3 className="text-2xl font-serif font-bold mb-8 text-navy">法人向け</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <h4 className="text-lg font-serif font-bold mb-2 text-navy">営業採用支援</h4>
              <p className="text-sm text-accent-ember mb-4">実務連動型</p>
              <p className="text-gray text-sm line-clamp-prose">営業人材を育てたい企業向け。採用から育成まで一気通貫でサポートし、成果創出できる営業人材を輩出します。</p>
            </Card>
            <Card className="p-8">
              <h4 className="text-lg font-serif font-bold mb-2 text-navy">営業コーチング</h4>
              <p className="text-sm text-accent-ember mb-4">育成・強化</p>
              <p className="text-gray text-sm line-clamp-prose">既存営業チームの営業力を高めるためのコーチング。成功パターンの言語化から仕組み化までサポート。</p>
            </Card>
            <Card className="p-8">
              <h4 className="text-lg font-serif font-bold mb-2 text-navy">営業職特化型転職支援</h4>
              <p className="text-sm text-accent-ember mb-4">採用・人材紹介</p>
              <p className="text-gray text-sm line-clamp-prose">営業人材を採用したい企業向け。営業適性と企業文化のマッチングを重視した採用支援。</p>
            </Card>
            <Card className="p-8">
              <h4 className="text-lg font-serif font-bold mb-2 text-navy">営業支援・BPO</h4>
              <p className="text-sm text-accent-ember mb-4">リソース補強</p>
              <p className="text-gray text-sm line-clamp-prose">営業リソースを補いたい企業向け。提案資料作成や初期接触を委託し、営業チームが本来の価値発揮に集中。</p>
            </Card>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-serif font-bold mb-8 text-navy">個人向け</h3>
          <Card className="p-8">
            <h4 className="text-lg font-serif font-bold mb-2 text-navy">SALES ENGINEERING LAB</h4>
            <p className="text-sm text-accent-ember mb-4">営業力強化プログラム</p>
            <p className="text-gray text-sm line-clamp-prose">営業力を高めたい個人向け。自分の強みを仕事や案件獲得に結びつけるスキルを習得。キャリアの選択肢を増やします。</p>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="outline">
            <Link to="/service">全サービスを見る</Link>
          </Button>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy/3">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-16 text-navy text-center">
            Case Studies
          </h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {featuredCases.map((cs) => (
              <Card key={cs.id} className="p-8">
                <h3 className="font-serif font-bold text-lg mb-4 text-navy">{cs.title}</h3>
                <div className="space-y-4 text-sm text-gray">
                  <p><span className="font-semibold">企業</span>: {cs.company}</p>
                  <p><span className="font-semibold">課題</span>: {cs.challenge}</p>
                  <p><span className="font-semibold">成果</span>: {cs.result}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button asChild>
              <Link to="/case-study">全ケーススタディを見る</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Media Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif font-bold mb-16 text-navy text-center">
          News & Media
        </h2>
        <div className="space-y-4 mb-12">
          {featuredNews.map((item) => (
            <Card key={item.id} className="p-6">
              <div className="flex items-start gap-4">
                <span className="text-xs font-semibold px-2 py-1 rounded bg-accent-blue/10 text-accent-blue whitespace-nowrap">
                  {item.type === 'news' ? 'NEWS' : 'MEDIA'}
                </span>
                <div className="flex-1">
                  <h3 className="font-serif font-bold text-navy mb-2">{item.title}</h3>
                  <p className="text-sm text-gray mb-2">{item.description}</p>
                  <p className="text-xs text-gray/70">{new Date(item.date).toLocaleDateString('ja-JP')}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center">
          <Button asChild variant="outline">
            <Link to="/media">全ニュースを見る</Link>
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy text-paper">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">
            営業の課題、相談してみませんか？
          </h2>
          <p className="text-lg text-paper/80 mb-8">
            個人と組織の可能性を解き放つ。選べる未来づくりを、まずはお問い合わせからお始めください。
          </p>
          <Button asChild size="lg" variant="default">
            <Link to="/contact">お問い合わせ</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

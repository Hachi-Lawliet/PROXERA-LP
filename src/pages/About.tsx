import { Card } from '@/components/ui/card'
import suheiFoto from '@/assets/shuhei-honda.webp'

export function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy/5 to-paper">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-8 text-navy">
            About Us
          </h1>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <h2 className="text-4xl font-serif font-bold mb-8 text-navy">Mission</h2>
        <p className="text-xl text-navy font-serif mb-6">
          個人と組織の可能性を解き放ち、選べる未来を増やす。
        </p>
        <div className="space-y-4 text-gray leading-relaxed line-clamp-prose">
          <p>
            私たちは、目の前の課題を解決するだけでなく、その先にある選択肢そのものを増やすことを目指しています。
          </p>
          <p>
            営業力を身につけること、キャリアの可能性を広げること、起業や挑戦への一歩を支えること。それらすべてを通じて、個人と組織が本来持つ力を発揮できる状態をつくります。
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy/3">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-8 text-navy">Vision</h2>
          <p className="text-xl text-navy font-serif mb-6">
            選択と挑戦が報われる日本をつくる。
          </p>
          <div className="space-y-4 text-gray leading-relaxed line-clamp-prose">
            <p>
              挑戦したいと思える人が増えること。そして、その挑戦が一時の熱量で終わらず、成果や成長としてきちんと返ってくること。
            </p>
            <p>
              私たちは、能力や意志のある人が埋もれず、自らの選択に希望を持てる社会を日本に広げていきます。
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h2 className="text-4xl font-serif font-bold mb-16 text-navy text-center">
          Our Values
        </h2>
        <div className="space-y-8">
          {[
            {
              num: '①',
              title: '量から逃げない',
              desc: '行動量は、可能性を現実に変える。',
            },
            {
              num: '②',
              title: '成功を言語化する',
              desc: '再現できる形にしてこそ、価値になる。',
            },
            {
              num: '③',
              title: '相手起点で価値を届ける',
              desc: '相手の前進に必要なことを、まっすぐ届ける。',
            },
            {
              num: '④',
              title: '実践で磨く',
              desc: '知るだけで終わらず、やって身につける。',
            },
            {
              num: '⑤',
              title: '自責で前進する',
              desc: 'できない理由ではなく、できる一歩に目を向ける。',
            },
            {
              num: '⑥',
              title: '明るく貪欲に伸びる',
              desc: '前向きさと成長意欲を、成果で証明する。',
            },
          ].map((val) => (
            <div key={val.num} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent-ember/10">
                  <span className="text-accent-ember font-display font-bold text-lg">
                    {val.num}
                  </span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-serif font-bold text-navy mb-2">
                  {val.title}
                </h3>
                <p className="text-gray line-clamp-prose">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CEO Message */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy/3">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-12 text-navy text-center">
            代表メッセージ
          </h2>

          <div className="bg-paper rounded-lg p-8 mb-12">
            <p className="text-lg text-navy font-serif mb-6">
              個人と組織の前進を、後押しする存在でありたい。
            </p>

            <div className="space-y-4 text-gray leading-relaxed line-clamp-prose">
              <p>
                私自身、新卒で入社したキーエンスでは、決して順風満帆な営業人生のスタートではありませんでした。周囲の同期が次々と成果を上げる中で、思うように結果を出せない自分とのギャップに悩む日々もありました。それでも試行錯誤を重ね、うまくいくパターンを言語化し、仕組み化することで、入社2年目には4半期連続でエリアレコードを更新。表彰を受けるまでになりました。
              </p>
              <p>
                この経験を通じて確信したのは、営業や成果創出は才能だけで決まるものではなく、再現可能な力にできるということです。生成AIの普及により、営業の周辺業務は効率化が進む一方で、信頼構築や意思決定支援、合意形成といった本質的な価値は、これからも人が担う領域です。
              </p>
              <p>
                だからこそ私たちは、採用・育成・実行支援を一気通貫で設計し、成果と再現性を両立できる営業人材・営業組織づくりを支援していきます。
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-accent-blue/10">
              <p className="font-serif font-bold text-navy mb-1">代表取締役 本田修平</p>
              <p className="text-sm text-gray">
                新卒で株式会社キーエンスに入社。R&D関連部署を対象にしたコンサルティングセールスに従事。エリアレコードを樹立したのちに退社。2022年にLINEマーケティング支援会社を創業し、代表取締役に就任。創業3年で総支援社数は300社を超え、26年1月に上場企業にM&A。26年6月に当社を創業。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Team */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h2 className="text-4xl font-serif font-bold mb-16 text-navy text-center">
          Executive Team
        </h2>

        <div className="space-y-12">
          <Card className="p-8">
            <div className="flex gap-8">
              <img
                src={suheiFoto}
                alt="本田修平 代表取締役"
                className="flex-shrink-0 w-32 h-40 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="text-2xl font-serif font-bold text-navy mb-2">
                  本田修平
                </h3>
                <p className="text-accent-ember font-semibold mb-4">代表取締役</p>
                <p className="text-gray leading-relaxed line-clamp-prose">
                  新卒で株式会社キーエンスに入社。R&D関連部署を対象にしたコンサルティングセールスに従事。エリアレコードを樹立したのちに退社。2022年にLINEマーケティング支援会社を創業し、代表取締役に就任。創業3年で総支援社数は300社を超え、26年1月に上場企業にM&A。26年6月に当社を創業。
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex gap-8">
              <div className="flex-shrink-0 w-32 h-32 bg-navy/10 rounded-lg" />
              <div className="flex-1">
                <h3 className="text-2xl font-serif font-bold text-navy mb-2">
                  奥居大輝
                </h3>
                <p className="text-accent-ember font-semibold mb-4">取締役</p>
                <p className="text-gray leading-relaxed line-clamp-prose">
                  新卒で株式会社キーエンスに入社。営業組織の構築と人材育成に携わり、複数チームの実績向上を実現。その経験を活かし、当社設立と同時に取締役として参画。営業組織再構築のプロフェッショナル。
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy/3">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-12 text-navy text-center">
            会社概要
          </h2>

          <Card className="p-8">
            <div className="space-y-4 text-gray">
              <div className="flex gap-4 border-b border-accent-blue/10 pb-4">
                <dt className="font-semibold text-navy whitespace-nowrap">会社名</dt>
                <dd>株式会社PROXERA（プロクセラ）</dd>
              </div>
              <div className="flex gap-4 border-b border-accent-blue/10 pb-4">
                <dt className="font-semibold text-navy whitespace-nowrap">代表者</dt>
                <dd>本田修平</dd>
              </div>
              <div className="flex gap-4 border-b border-accent-blue/10 pb-4">
                <dt className="font-semibold text-navy whitespace-nowrap">事業内容</dt>
                <dd>営業コーチング / 営業職特化型転職支援 / 営業支援</dd>
              </div>
              <div className="flex gap-4 border-b border-accent-blue/10 pb-4">
                <dt className="font-semibold text-navy whitespace-nowrap">資本金</dt>
                <dd>500万円</dd>
              </div>
              <div className="flex gap-4 border-b border-accent-blue/10 pb-4">
                <dt className="font-semibold text-navy whitespace-nowrap">設立</dt>
                <dd>2026年6月</dd>
              </div>
              <div className="flex gap-4">
                <dt className="font-semibold text-navy whitespace-nowrap">住所</dt>
                <dd>〒107-0061 東京都港区北青山一丁目3番1号 アールキューブ青山3階</dd>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}

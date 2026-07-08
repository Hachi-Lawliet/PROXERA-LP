import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { services } from '@/data/services'

export function Service() {
  const corporateServices = services.filter(s => s.type === 'corporate')
  const personalServices = services.filter(s => s.type === 'personal')

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy/5 to-paper">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-8 text-navy">
            Services
          </h1>
          <p className="text-lg text-gray">
            個人と組織の可能性を引き出す、3つのサービス
          </p>
        </div>
      </section>

      {/* Corporate Services */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-serif font-bold mb-16 text-navy">
          法人向けサービス
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {corporateServices.map((service, idx) => (
            <Card key={service.id} className="p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <span className="text-accent-ember font-display text-3xl font-bold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <CardTitle className="text-2xl font-serif mb-2 text-navy">
                {service.title}
              </CardTitle>
              <CardDescription className="text-accent-blue font-semibold mb-4">
                {service.subtitle}
              </CardDescription>
              <p className="text-gray leading-relaxed line-clamp-prose">
                {service.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="bg-navy/3 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-serif font-bold text-navy mb-6">
            実務連動型 営業採用支援について
          </h3>
          <div className="space-y-4 text-gray leading-relaxed line-clamp-prose">
            <p>
              営業採用支援は、採用から育成、実行支援までを統合したプログラムです。採用候補者の営業適性を正確に見極めるだけでなく、入社後の継続的な育成支援により、成果を出せる営業人材を輩出します。
            </p>
            <p>
              業界経験や成功パターンの言語化から、組織全体での再現性向上までをサポート。営業組織の強化を、スピード感をもって実現できます。
            </p>
          </div>
        </div>
      </section>

      {/* Personal Services */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy/3">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-16 text-navy">
            個人向けサービス
          </h2>

          <div className="max-w-2xl mx-auto">
            {personalServices.map((service) => (
              <Card key={service.id} className="p-8 bg-paper">
                <CardTitle className="text-2xl font-serif mb-2 text-navy">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-accent-blue font-semibold mb-4">
                  {service.subtitle}
                </CardDescription>
                <p className="text-gray leading-relaxed line-clamp-prose">
                  {service.description}
                </p>

                <div className="mt-8 pt-8 border-t border-accent-blue/10">
                  <h4 className="font-serif font-bold text-navy mb-4">
                    SALES ENGINEERING LAB の3つのポイント
                  </h4>
                  <ul className="space-y-3">
                    {[
                      '営業経験ゼロから、6ヶ月で営業力の基礎を習得',
                      '自分の強みを営業スキルに転換し、案件獲得に活かす方法を学ぶ',
                      '実践を通じて、再現可能な営業成功パターンを身につける',
                    ].map((point, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="flex-shrink-0 text-accent-ember font-bold">→</span>
                        <span className="text-gray">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Flow */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-4xl font-serif font-bold mb-16 text-navy text-center">
          サービス導入の流れ
        </h2>

        <div className="space-y-8">
          {[
            {
              step: '01',
              title: 'ヒアリング',
              desc: '現在の営業課題と組織の状況をお伺いします。',
            },
            {
              step: '02',
              title: 'プロポーザル',
              desc: '課題に対する具体的なソリューションをご提案。',
            },
            {
              step: '03',
              title: '契約・開始',
              desc: 'サービス開始。定期的なレビューと改善を実施。',
            },
            {
              step: '04',
              title: 'フォローアップ',
              desc: '継続的なサポートで、成果の最大化を実現。',
            },
          ].map((item) => (
            <div key={item.step} className="flex gap-8">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-accent-ember/10">
                  <span className="text-accent-ember font-display font-bold text-2xl">
                    {item.step}
                  </span>
                </div>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-serif font-bold text-navy mb-2">
                  {item.title}
                </h3>
                <p className="text-gray">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

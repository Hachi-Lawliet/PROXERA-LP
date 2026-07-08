import { Card } from '@/components/ui/card'
import { caseStudies } from '@/data/caseStudies'

export function CaseStudy() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy/5 to-paper">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-8 text-navy">
            Case Studies
          </h1>
          <p className="text-lg text-gray">
            営業課題の解決と組織の成長を実現した事例
          </p>
        </div>
      </section>

      {/* Case List */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="space-y-12">
          {caseStudies.map((cs, idx) => (
            <Card key={cs.id} className="p-8 hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="inline-block">
                  <span className="text-accent-ember font-display text-3xl font-bold">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>

              <h2 className="text-2xl font-serif font-bold text-navy mb-4">
                {cs.title}
              </h2>

              <div className="grid md:grid-cols-2 gap-8 mb-6">
                <div>
                  <p className="text-sm font-semibold text-accent-blue mb-1">企業</p>
                  <p className="text-navy font-serif">{cs.company}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-accent-blue mb-1">業種</p>
                  <p className="text-navy font-serif">{cs.industry}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="border-t border-accent-blue/10 pt-6">
                  <h3 className="font-serif font-bold text-navy mb-3">課題</h3>
                  <p className="text-gray leading-relaxed line-clamp-prose">
                    {cs.challenge}
                  </p>
                </div>

                <div className="border-t border-accent-blue/10 pt-6">
                  <h3 className="font-serif font-bold text-navy mb-3">対応内容</h3>
                  <p className="text-gray leading-relaxed line-clamp-prose">
                    {cs.solution}
                  </p>
                </div>

                <div className="border-t border-accent-blue/10 pt-6 bg-accent-ember/5 -mx-8 px-8 py-6">
                  <h3 className="font-serif font-bold text-navy mb-3">成果</h3>
                  <p className="text-navy font-semibold leading-relaxed">
                    {cs.result}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy text-paper text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-6">
            あなたの営業課題も解決できます
          </h2>
          <p className="text-lg text-paper/80 mb-8">
            まずはお気軽にお問い合わせください。課題をお伺いして、具体的なソリューションをご提案いたします。
          </p>
        </div>
      </section>
    </div>
  )
}

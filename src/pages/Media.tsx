import { Card } from '@/components/ui/card'
import { news } from '@/data/news'

export function Media() {
  const newsItems = news.filter(n => n.type === 'news')
  const mediaItems = news.filter(n => n.type === 'media')

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy/5 to-paper">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-8 text-navy">
            News & Media
          </h1>
          <p className="text-lg text-gray">
            PROXERAの最新情報とメディア掲載実績
          </p>
        </div>
      </section>

      {/* News */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-serif font-bold mb-12 text-navy">
          最新ニュース
        </h2>

        <div className="space-y-6">
          {newsItems.map((item) => (
            <Card key={item.id} className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent-blue/10 text-accent-blue">
                      NEWS
                    </span>
                    <time className="text-xs text-gray">
                      {new Date(item.date).toLocaleDateString('ja-JP', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Media Coverage */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-accent-blue/10">
        <h2 className="text-3xl font-serif font-bold mb-12 text-navy">
          メディア掲載実績
        </h2>

        <div className="space-y-6">
          {mediaItems.map((item) => (
            <Card key={item.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold px-2.5 py.5 rounded-full bg-accent-ember/10 text-accent-ember">
                      MEDIA
                    </span>
                    <time className="text-xs text-gray">
                      {new Date(item.date).toLocaleDateString('ja-JP', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      className="inline-flex items-center text-sm font-semibold text-accent-blue hover:text-accent-ember transition-colors"
                    >
                      記事を読む →
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Empty State Message */}
      {news.length === 0 && (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
          <p className="text-gray">
            近日中により多くのニュースとメディア掲載情報が更新されます。
          </p>
        </section>
      )}
    </div>
  )
}

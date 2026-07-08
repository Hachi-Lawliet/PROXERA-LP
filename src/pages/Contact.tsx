import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { submitContact } from '@/lib/contact'

const contactSchema = z.object({
  company: z.string().min(1, '会社名を入力してください'),
  name: z.string().min(1, 'お名前を入力してください'),
  phone: z.string().min(10, '電話番号を入力してください'),
  email: z.string().email('有効なメールアドレスを入力してください'),
  message: z.string().min(10, 'お問い合わせ内容を詳しく入力してください'),
})

type ContactFormData = z.infer<typeof contactSchema>

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true)
    try {
      await submitContact(data)
      setIsSubmitted(true)
      reset()
      setTimeout(() => setIsSubmitted(false), 5000)
    } catch (error) {
      console.error('送信エラー:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-navy/5 to-paper">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-8 text-navy">
            Contact
          </h1>
          <p className="text-lg text-gray">
            営業に関するご相談は、お気軽にお問い合わせください
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 md:p-12">
            {isSubmitted ? (
              <div className="text-center py-12">
                <h2 className="text-2xl font-serif font-bold text-navy mb-4">
                  送信完了しました
                </h2>
                <p className="text-gray mb-6">
                  ご協力ありがとうございます。お問い合わせ内容を確認後、担当者からご連絡させていただきます。
                </p>
                <p className="text-sm text-gray">
                  通常、営業日2〜3日以内にご返信いたします。
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    会社名 <span className="text-accent-ember">*</span>
                  </label>
                  <Input
                    placeholder="例：株式会社〇〇"
                    {...register('company')}
                    disabled={isLoading}
                  />
                  {errors.company && (
                    <p className="text-sm text-accent-ember mt-1">
                      {errors.company.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    お名前 <span className="text-accent-ember">*</span>
                  </label>
                  <Input
                    placeholder="例：山田太郎"
                    {...register('name')}
                    disabled={isLoading}
                  />
                  {errors.name && (
                    <p className="text-sm text-accent-ember mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    電話番号 <span className="text-accent-ember">*</span>
                  </label>
                  <Input
                    placeholder="例：090-1234-5678"
                    {...register('phone')}
                    disabled={isLoading}
                  />
                  {errors.phone && (
                    <p className="text-sm text-accent-ember mt-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    メールアドレス <span className="text-accent-ember">*</span>
                  </label>
                  <Input
                    type="email"
                    placeholder="例：example@company.jp"
                    {...register('email')}
                    disabled={isLoading}
                  />
                  {errors.email && (
                    <p className="text-sm text-accent-ember mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">
                    お問い合わせ内容 <span className="text-accent-ember">*</span>
                  </label>
                  <Textarea
                    placeholder="営業課題や相談内容について詳しくお聞きします"
                    rows={6}
                    {...register('message')}
                    disabled={isLoading}
                  />
                  {errors.message && (
                    <p className="text-sm text-accent-ember mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? '送信中...' : '送信する'}
                  </Button>
                </div>

                <p className="text-xs text-gray/70 text-center">
                  送信することで、個人情報の取り扱いに関する
                  <a href="#" className="text-accent-blue hover:underline">
                    プライバシーポリシー
                  </a>
                  に同意したものとみなします。
                </p>
              </form>
            )}
          </Card>

          {/* Contact Info */}
          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <Card className="p-6">
              <h3 className="font-serif font-bold text-navy mb-4">
                営業時間
              </h3>
              <p className="text-gray">
                月〜金　10:00～18:00<br />
                土日祝休業
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-serif font-bold text-navy mb-4">
                所在地
              </h3>
              <p className="text-gray text-sm">
                〒107-0061<br />
                東京都港区北青山一丁目3番1号<br />
                アールキューブ青山3階
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

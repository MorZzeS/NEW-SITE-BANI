import { defaultOpenGraph } from '@/lib/site-metadata'
import { LegalDocument } from '@/components/privacy/LegalDocument'
export const metadata = { title: 'Согласие на обработку персональных данных', description: 'Цели и условия обработки персональных данных BANGER.SU, срок действия согласия и порядок его отзыва.', alternates: { canonical: 'https://banger.su/soglasie-pd' } ,
  openGraph: { ...defaultOpenGraph, url: 'https://banger.su/soglasie-pd', title: 'Согласие на обработку персональных данных', description: 'Цели и условия обработки персональных данных BANGER.SU, срок действия согласия и порядок его отзыва.' },
}
export default function SoglasiePdPage() { return <LegalDocument kind="consent" /> }

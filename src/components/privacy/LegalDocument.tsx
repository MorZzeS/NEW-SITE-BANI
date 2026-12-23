import { Fragment, type ReactNode } from 'react'
import documents from '@/data/site-legal.json'
import { withBasePath } from '@/lib/site-path'
import { releasePolicy } from '@/lib/release-policy'
import { leadDocumentBundle } from '@/data/lead-documents'
import { ApprovedLeadText } from '@/components/forms/ApprovedLeadText'

type Block = { type: string; text?: string; headers?: string[]; rows?: string[][] }

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index} className="text-[0.9em] [overflow-wrap:anywhere]">{part.slice(1, -1)}</code>
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index} className="font-semibold text-cream">{part.slice(2, -2)}</strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link && /^(?:https?:\/\/|mailto:|\/)/.test(link[2])) return <a key={index} href={withBasePath(link[2])} className="underline underline-offset-4 text-gold-400" {...(link[2].startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{link[1]}</a>
    return <Fragment key={index}>{part}</Fragment>
  })
}

export function LegalDocument({ kind, useLeadSnapshot = kind === 'consent' || kind === 'policy', showArchiveNotice = false }: { kind: keyof typeof documents; useLeadSnapshot?: boolean; showArchiveNotice?: boolean }) {
  const document = documents[kind]
  const snapshot = releasePolicy.onlineLeads && leadDocumentBundle.documents && useLeadSnapshot && (kind === 'consent' || kind === 'policy')
    ? leadDocumentBundle.documents[kind]
    : null
  return <article className="pt-28 pb-20"><div className="prose-column">
    <h1 className="text-3xl sm:text-4xl font-bold text-cream mb-5">{snapshot && kind === 'consent' ? 'Согласие на обработку персональных данных' : document.title}</h1>
    {showArchiveNotice && <p className="mb-6 text-sm leading-7 text-cream/75">Здесь приведена редакция, закреплённая за формой заявки. Текущий режим работы сайта, включая аналитику, описан в <a className="underline underline-offset-4 text-gold-400" href={withBasePath('/privacy')}>актуальной политике</a>.</p>}
    {snapshot && (kind === 'consent' || kind === 'policy') ? <div className="text-sm leading-7 text-cream/75"><ApprovedLeadText kind={kind} document={snapshot} paragraphs /></div> : <>
    <nav aria-label="Содержание документа" className="mb-9"><ol className="space-y-2 text-sm text-gold-400">{document.sections.map((section, index) => <li key={section.id}><a href={`#${section.id}`} className="underline underline-offset-4">{/^\d+\./.test(section.title) ? section.title : `${index + 1}. ${section.title}`}</a></li>)}</ol></nav>
    <div className="space-y-10">{document.sections.map((section, sectionIndex) => <section id={section.id} key={section.id} className="scroll-mt-28">
      <h2 className="text-xl sm:text-2xl font-semibold text-cream mb-4">{/^\d+\./.test(section.title) ? section.title : `${sectionIndex + 1}. ${section.title}`}</h2>
      <div className="space-y-4 text-sm leading-7 text-cream/75">{(section.blocks as Block[]).map((block, index) => block.type === 'table'
        ? <div key={index} className="overflow-x-auto"><table className="w-full border-collapse text-sm leading-7"><thead><tr>{block.headers?.map(header => <th key={header} scope="col" className="border-b border-[var(--glass-border)] py-3 pr-3 text-left font-semibold text-cream">{inline(header)}</th>)}</tr></thead><tbody>{block.rows?.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex} className="border-b border-[var(--glass-border)] py-3 pr-3 align-top [overflow-wrap:anywhere]">{inline(cell)}</td>)}</tr>)}</tbody></table></div>
        : <p key={index} className="[overflow-wrap:anywhere]">{inline(block.text || '')}</p>)}</div>
    </section>)}</div>
    </>}
    <footer className="mt-12 text-sm leading-7 text-cream/75">По вопросам данных и отзыва согласия: <a href="mailto:banger.ram@bk.ru" className="text-gold-400 underline underline-offset-4">banger.ram@bk.ru</a>.</footer>
  </div></article>
}

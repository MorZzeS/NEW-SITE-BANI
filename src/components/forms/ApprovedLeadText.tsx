import type { LeadDocument } from '@/data/lead-documents'

type DocumentKind = 'checkbox' | 'consent' | 'policy'

export function ApprovedLeadText({ kind, document, paragraphs = false }: { kind: DocumentKind; document: LeadDocument; paragraphs?: boolean }) {
  // Escape all text markup before encoding CR, which the HTML parser otherwise converts to LF.
  const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('\r', '&#13;')
  if (paragraphs) return <div data-lead-document={kind} className="break-words">{document.text.split(/(\r?\n\r?\n)/).map((part, index) =>
    /^(?:\r?\n){2}$/.test(part)
      ? <span key={index} dangerouslySetInnerHTML={{ __html: escape(part) }} />
      : <p key={index} className="mb-4 whitespace-pre-wrap last:mb-0" dangerouslySetInnerHTML={{ __html: escape(part) }} />
  )}</div>
  return <span data-lead-document={kind} className="whitespace-pre-wrap break-words" dangerouslySetInnerHTML={{ __html: escape(document.text) }} />
}

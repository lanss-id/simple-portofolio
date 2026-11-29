import { Fragment, type ReactNode } from 'react'

// Minimal, dependency-free renderer: ## / ### headings, paragraphs, - lists, ``` code, `inline`, **bold**, [text](https://...)
function inline(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g)
  return parts.map((part, i) => {
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/)
    if (link) return <a key={i} href={link[2]} rel="noopener noreferrer">{link[1]}</a>
    return <Fragment key={i}>{part}</Fragment>
  })
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.split(/\n{2,}/)
  const out: ReactNode[] = []
  let code: string[] | null = null
  blocks.forEach((block, i) => {
    if (code) {
      if (block.trim().endsWith('```')) {
        code.push(block.replace(/```\s*$/, ''))
        out.push(<pre key={i}><code>{code.join('\n\n')}</code></pre>)
        code = null
      } else code.push(block)
      return
    }
    if (block.startsWith('```')) {
      const body = block.replace(/^```.*\n?/, '')
      if (body.trim().endsWith('```')) out.push(<pre key={i}><code>{body.replace(/```\s*$/, '')}</code></pre>)
      else code = [body]
    } else if (block.startsWith('### ')) out.push(<h3 key={i}>{inline(block.slice(4))}</h3>)
    else if (block.startsWith('## ')) out.push(<h2 key={i}>{inline(block.slice(3))}</h2>)
    else if (/^- /.test(block))
      out.push(<ul key={i}>{block.split('\n').map((l, j) => <li key={j}>{inline(l.replace(/^- /, ''))}</li>)}</ul>)
    else out.push(<p key={i}>{inline(block.replace(/\n/g, ' '))}</p>)
  })
  return <div className="prose post-body">{out}</div>
}

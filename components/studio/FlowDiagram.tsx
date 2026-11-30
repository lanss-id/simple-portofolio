import type { CSSProperties } from 'react'
import { BadgeCheck, Braces, Database, Flag, Images, MessageSquare, Route, ScanEye, Send, ShieldCheck, TriangleAlert, Wrench, ListChecks, Workflow } from 'lucide-react'
import type { FlowIcon, FlowNode } from '@/data/flows'
import type { Locale } from '@/data/studio'

const icons: Record<FlowIcon, typeof Send> = {
  problem: TriangleAlert,
  build: Wrench,
  proof: BadgeCheck,
  goal: Flag,
  send: Send,
  auth: ShieldCheck,
  route: Route,
  photos: Images,
  analyze: ScanEye,
  parse: Braces,
  reply: MessageSquare,
  database: Database,
  plan: ListChecks,
  ship: Workflow,
}

// Glanceable flow: icon, short label and a few short chips per step, all taken from text that already exists on the page.
export function FlowDiagram({ nodes, locale, caption }: { nodes: FlowNode[]; locale: Locale; caption: string }) {
  const compact = nodes.every((n) => !n.chips)
  return (
    <figure className="flow" aria-label={caption}>
      <ol className={'flow-list' + (compact ? ' flow-pipeline' : '')}>
        {nodes.map((node, i) => {
          const Icon = icons[node.icon]
          return (
            <li key={node.label.en} className="flow-node" style={{ ['--i' as string]: i } as CSSProperties}>
              <span className="flow-icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <span className="flow-label">{node.label[locale]}</span>
              {node.chips && (
                <ul className="flow-chips">
                  {node.chips.map((chip) => (
                    <li key={chip.en}>{chip[locale]}</li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
      <figcaption className="flow-caption">{caption}</figcaption>
    </figure>
  )
}

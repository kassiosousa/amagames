import { PageShell, accent } from '../components/ui.jsx'
import { groupRules } from '../data.js'

export default function RegrasGrupo() {
  return (
    <PageShell kicker="Comunidade" title="Regras do Grupo do WhatsApp">
      <div className="max-w-3xl">
        <ol className="space-y-10">
          {groupRules.rules.map((r, i) => (
            <li key={r.title}>
              <span className={`block h-1 w-10 ${accent(i)}`} aria-hidden="true" />
              <h2 className="mt-3 text-xl font-extrabold">{i + 1}. {r.title}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-mute">
                {r.items.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-12 space-y-1 border-t border-line pt-8 font-medium">
          {groupRules.closing.map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>
    </PageShell>
  )
}

import { AlertTriangle, BookOpen, ChevronDown, Lightbulb, LockKeyhole, Scale, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LearnixResponse } from "@/lib/learning-types";
import { useLearnix } from "./store";

export function ResponseView({ response }: { response: LearnixResponse }) {
  const { answer, analysis } = response;
  const { setCoachOpen } = useLearnix();
  const unsupported = answer.id.startsWith("fallback");
  const referral = unsupported || Boolean(analysis.impact);
  return (
    <div className="space-y-3 break-words">
      {analysis.privacy && <section role="note" aria-label="Privacy warning" className="rounded-lg border border-warning/40 bg-warning/10 p-3"><h3 className="flex items-center gap-2 text-sm font-semibold text-warning"><LockKeyhole className="size-4 shrink-0" />Privacidad</h3><p className="mt-1 text-sm text-muted-foreground">{analysis.privacy.warning}</p><details className="mt-2 text-xs text-muted-foreground"><summary className="cursor-pointer">Qué se conserva</summary><p className="mt-2">{analysis.privacy.storage}</p></details></section>}
      {analysis.impact && <div role="alert" className="flex items-start gap-2 text-sm text-warning"><AlertTriangle className="mt-0.5 size-4 shrink-0" /><strong>{analysis.impact.urgent ? "Posible urgencia: busca ayuda humana ahora." : "Decisión de alto impacto: requiere valoración humana."}</strong></div>}
      <p className="leading-relaxed" data-testid="brief-answer">{answer.introduction}</p>
      {answer.explanation.map((text) => <p key={text} className="leading-relaxed">{text}</p>)}
      {answer.sources.length > 0 ? <div className="space-y-2 border-t border-border pt-3 text-sm"><span className="flex items-center gap-2 font-semibold"><BookOpen className="size-4 text-accent" />Fuente</span>{answer.sources.map((source) => <div key={source.url}><a className="text-accent hover:underline" href={source.url} target="_blank" rel="noreferrer">{source.title}</a><p className="mt-1 text-xs text-muted-foreground">{source.organization}{source.section && ` · ${source.section}`} · {source.type}</p></div>)}</div> : !unsupported && <p className="text-xs text-muted-foreground">No hay una fuente documental preconfigurada suficiente para este caso. Esta orientación no es una evaluación profesional.</p>}
      {referral && <Button variant="outline" size="sm" onClick={() => setCoachOpen(true)}><UserRound />Hablar con un coach</Button>}
      {analysis.bias && <details className="group rounded-lg border border-border p-3"><summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold"><Scale className="size-4 text-accent" />Bias awareness<ChevronDown className="ml-auto size-4 group-open:rotate-180" /></summary><p className="mt-2 text-sm text-muted-foreground">{analysis.bias.assumption} {analysis.bias.explanation} La coincidencia usa patrones locales, no prueba una detección completa de sesgos.</p></details>}
      <details className="group border-t border-border pt-3"><summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-muted-foreground"><Lightbulb className="size-4 text-primary" />¿Por qué esta respuesta?<ChevronDown className="ml-auto size-4 group-open:rotate-180" /></summary><div className="mt-3 space-y-2 text-sm text-muted-foreground"><p>{response.origin === "openrouter" ? `OpenRouter redactó esta respuesta usando únicamente el contenido local «${answer.topic}» como contexto permitido.` : `Se seleccionó el contenido local «${answer.topic}» mediante reglas explícitas.`} Las referencias son bibliografía preconfigurada, no documentos consultados en esta conversación. No se realizó una búsqueda externa ni verificación en tiempo real.</p><ul className="list-disc space-y-1 pl-5">{analysis.appliedCriteria.map((criterion) => <li key={criterion}>{criterion}</li>)}</ul><p>Sesgo: {analysis.bias ? analysis.bias.category : "ningún patrón local coincidió; no garantiza imparcialidad"}. Privacidad: {analysis.privacy ? "se mostró una advertencia, no protección técnica" : "sin coincidencia local; no garantiza ausencia de datos personales"}. Derivación: {referral ? "se ofrece un aviso informativo; no conecta con una persona" : "no fue necesaria según estas reglas"}.</p>{answer.limitations.map((item) => <p key={item}>{item}</p>)}</div></details>
      {answer.criticalQuestions.length > 0 && <details className="border-t border-border pt-3"><summary className="cursor-pointer text-sm text-muted-foreground">Pensamiento crítico</summary><ul className="mt-2 space-y-1 text-sm text-muted-foreground">{answer.criticalQuestions.map((q) => <li key={q}>{q}</li>)}</ul></details>}
    </div>
  );
}

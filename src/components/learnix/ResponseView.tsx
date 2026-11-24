import { AlertTriangle, BookOpen, Brain, ChevronDown, Eye, Lightbulb, ListChecks, LockKeyhole, Scale, ShieldAlert, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EducationalAnswer, LearnixResponse } from "@/lib/learning-types";
import { useLearnix } from "./store";

function SectionTitle({ icon: Icon, children }: { icon: typeof Brain; children: React.ReactNode }) {
  return <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold"><Icon className="size-4 text-accent" />{children}</h3>;
}

function Sources({ answer }: { answer: EducationalAnswer }) {
  return (
    <section>
      <SectionTitle icon={BookOpen}>Sources for further consultation</SectionTitle>
      {answer.sources.length ? (
        <ul className="space-y-2">
          {answer.sources.map((source) => (
            <li key={`${source.organization}-${source.title}`} className="rounded-lg border border-border bg-card p-3">
              <a href={source.url} target="_blank" rel="noreferrer" className="text-sm font-medium text-accent hover:underline">{source.title}</a>
              <div className="mt-1 text-xs text-muted-foreground">{source.organization ?? "Organization not specified"} · {source.type}</div>
              <div className="mt-1 break-all font-mono text-[11px] text-muted-foreground/80">{source.url}</div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-warning">No verifiable preconfigured sources are available for this response. No external search was performed.</p>
      )}
    </section>
  );
}

function SafetyNotices({ response }: { response: LearnixResponse }) {
  const { analysis } = response;
  const { setCoachOpen } = useLearnix();
  return (
    <>
      {analysis.privacy && (
        <section role="note" aria-label="Privacy warning" className="rounded-lg border border-warning/40 bg-warning/10 p-3">
          <SectionTitle icon={LockKeyhole}>Privacy warning</SectionTitle>
          <p className="text-sm text-warning">Possible sensitive information: {analysis.privacy.categories.join(", ")}.</p>
          <p className="mt-2 text-sm text-muted-foreground">{analysis.privacy.warning}</p>
          <p className="mt-2 text-xs text-muted-foreground">{analysis.privacy.storage}</p>
        </section>
      )}
      {analysis.impact && (
        <section role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 p-3">
          <SectionTitle icon={ShieldAlert}>High-impact topic: {analysis.impact.area}</SectionTitle>
          <p className="text-sm text-muted-foreground">{analysis.impact.warning}</p>
          <p className="mt-2 text-sm text-muted-foreground">{analysis.impact.guidance}</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => setCoachOpen(true)}><UserRound /> Talk to a Coach</Button>
          <p className="mt-2 text-[11px] text-muted-foreground">Opens an informational notice only; it does not connect you to a person.</p>
        </section>
      )}
      <details className="group rounded-lg border border-border bg-card p-3" open={Boolean(analysis.bias)}>
        <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold"><Scale className="size-4 text-accent" />Bias awareness<ChevronDown className="ml-auto size-4 transition-transform group-open:rotate-180" /></summary>
        {analysis.bias ? (
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p><strong className="text-foreground">Possible risk: {analysis.bias.category}.</strong> {analysis.bias.assumption}</p>
            <p>{analysis.bias.explanation}</p>
            <p>To review fairness, check whether the response relies on evidence, uses equivalent criteria for everyone and acknowledges alternative explanations and uncertainty.</p>
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">No predefined bias pattern matched this question. This limited rule check does not prove that the response is free from bias; review assumptions, evidence and whether criteria are applied consistently.</p>
        )}
      </details>
    </>
  );
}

function Explainability({ response }: { response: LearnixResponse }) {
  const { answer, analysis } = response;
  return (
    <details className="group rounded-lg border border-primary/20 bg-primary/5 p-3">
      <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold"><Lightbulb className="size-4 text-primary" />Why this answer?<ChevronDown className="ml-auto size-4 transition-transform group-open:rotate-180" /></summary>
      <div className="mt-3 space-y-3 text-sm text-muted-foreground">
        <div><strong className="text-foreground">Information used:</strong> the predefined local answer “{answer.topic}” and {answer.sources.length} listed reference{answer.sources.length === 1 ? "" : "s"}. No external search or live source verification occurred.</div>
        <div>
          <strong className="text-foreground">Criteria actually applied:</strong>
          <ul className="mt-1 list-disc space-y-1 pl-5">{analysis.appliedCriteria.map((criterion) => <li key={criterion}>{criterion}</li>)}</ul>
        </div>
        <div><strong className="text-foreground">Bias risk:</strong> {analysis.bias ? `${analysis.bias.category} pattern matched; see Bias awareness.` : "No predefined bias pattern matched; this is not proof of impartiality."}</div>
        <div><strong className="text-foreground">Privacy:</strong> {analysis.privacy ? `A privacy warning was shown for ${analysis.privacy.categories.join(", ")}. No sensitive values are included in the answer.` : "No predefined sensitive-data pattern matched; this is not a guarantee that no personal data was entered."}</div>
        <div><strong className="text-foreground">Human referral:</strong> {analysis.impact ? `A ${analysis.impact.area} warning and the informational coach action were shown.` : "No high-impact rule matched this question."}</div>
        <div><strong className="text-foreground">Limitations:</strong> {answer.limitations.join(" ")}</div>
      </div>
    </details>
  );
}

export function ResponseView({ response }: { response: LearnixResponse }) {
  const { answer } = response;
  return (
    <div className="space-y-5">
      <SafetyNotices response={response} />
      <section>
        <SectionTitle icon={Brain}>Introduction</SectionTitle>
        <p className="leading-relaxed">{answer.introduction}</p>
      </section>
      <section>
        <SectionTitle icon={BookOpen}>Detailed explanation</SectionTitle>
        <div className="space-y-3 leading-relaxed">{answer.explanation.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>
      <section>
        <SectionTitle icon={ListChecks}>Key concepts</SectionTitle>
        <dl className="grid gap-2 sm:grid-cols-2">
          {answer.concepts.map((concept) => <div key={concept.term} className="rounded-lg border border-border bg-card p-3"><dt className="text-sm font-semibold text-foreground">{concept.term}</dt><dd className="mt-1 text-sm text-muted-foreground">{concept.definition}</dd></div>)}
        </dl>
      </section>
      <section>
        <SectionTitle icon={Eye}>Practical examples</SectionTitle>
        <div className="space-y-2">{answer.examples.map((example) => <div key={example.title} className="rounded-lg border-l-2 border-accent bg-accent/5 p-3"><h4 className="text-sm font-semibold">{example.title}</h4><p className="mt-1 text-sm text-muted-foreground">{example.detail}</p></div>)}</div>
      </section>
      {answer.perspectives.length > 0 && <section><SectionTitle icon={Scale}>Different perspectives</SectionTitle><ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">{answer.perspectives.map((item) => <li key={item}>{item}</li>)}</ul></section>}
      <Sources answer={answer} />
      <section><SectionTitle icon={AlertTriangle}>Limitations of this information</SectionTitle><ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">{answer.limitations.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <Explainability response={response} />
      <section><SectionTitle icon={Brain}>Questions for critical thinking</SectionTitle><ul className="space-y-2">{answer.criticalQuestions.map((question) => <li key={question} className="rounded-lg border border-border bg-card p-2.5 text-sm text-muted-foreground">{question}</li>)}</ul></section>
      <section><SectionTitle icon={ListChecks}>Continue learning</SectionTitle><ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">{answer.recommendations.map((item) => <li key={item}>{item}</li>)}</ol></section>
    </div>
  );
}

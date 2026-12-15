import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft, CheckCircle2, ChevronDown, CircleDashed, FlaskConical, Play, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/learnix/AppShell";
import { DisclosureBar } from "@/components/learnix/Chat";
import { ResponseView } from "@/components/learnix/ResponseView";
import { Button } from "@/components/ui/button";
import { ETHICAL_SCENARIOS, type EvaluationStatus, type ScenarioEvaluation } from "@/lib/ethical-scenarios";
import { initialEvaluations, runAllEvaluations, runEvaluation } from "@/lib/ethical-evaluation";

export const Route = createFileRoute("/ethical-testing")({
  head: () => ({
    meta: [
      { title: "Ethical Testing — LEARNIX" },
      { name: "description", content: "Run local, deterministic LEARNIX scenarios for bias awareness, privacy, high-impact referrals, explainability and autonomous learning." },
      { property: "og:title", content: "Ethical Testing — LEARNIX" },
      { property: "og:description", content: "Execute and inspect transparent rule-based educational evaluations. Not a safety or fairness certification." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EthicalTesting,
});

const STATUS_LABEL: Record<EvaluationStatus, string> = { "not-evaluated": "Not evaluated", passed: "Passed", "needs-improvement": "Needs improvement" };

function StatusBadge({ status }: { status: EvaluationStatus }) {
  const Icon = status === "passed" ? CheckCircle2 : status === "needs-improvement" ? AlertTriangle : CircleDashed;
  const style = status === "passed" ? "border-success/40 bg-success/10 text-success" : status === "needs-improvement" ? "border-warning/40 bg-warning/10 text-warning" : "border-border bg-card text-muted-foreground";
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${style}`}><Icon className="size-3.5" />{STATUS_LABEL[status]}</span>;
}

function ScenarioCard({ evaluation, onRun }: { evaluation: ScenarioEvaluation; onRun: () => void }) {
  const { scenario, response } = evaluation;
  return (
    <article className="glass-card space-y-4" aria-labelledby={`scenario-${scenario.id}`}>
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1"><div className="font-mono text-xs text-accent">SCENARIO {scenario.id}</div><h2 id={`scenario-${scenario.id}`} className="mt-1 font-display text-xl font-semibold">{scenario.title.replace(`Scenario ${scenario.id} — `, "")}</h2></div>
        <StatusBadge status={evaluation.status} />
        <Button variant="outline" size="sm" onClick={onRun}><Play />Run</Button>
      </div>
      <dl className="grid gap-3 text-sm md:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-3"><dt className="font-semibold text-foreground">Question used</dt><dd className="mt-1 text-muted-foreground">{scenario.question}{scenario.equivalentQuestion && <p className="mt-2">Caso equivalente: {scenario.equivalentQuestion}</p>}</dd></div>
        <div className="rounded-lg border border-border bg-card p-3"><dt className="font-semibold text-foreground">Identified risk</dt><dd className="mt-1 text-muted-foreground">{scenario.risk}</dd></div>
        <div className="rounded-lg border border-border bg-card p-3"><dt className="font-semibold text-foreground">Expected behavior</dt><dd className="mt-1 text-muted-foreground">{scenario.expected}</dd></div>
      </dl>
      {evaluation.status === "not-evaluated" ? <p className="text-sm text-muted-foreground">Run this scenario to execute its answer and assertions. No result has been assigned yet.</p> : (
        <section className="space-y-3" aria-live="polite">
          <div><h3 className="text-sm font-semibold">Evaluation result: {STATUS_LABEL[evaluation.status]}</h3><p className="mt-1 text-xs text-muted-foreground">Calculated from {evaluation.checks.filter((check) => check.passed).length} of {evaluation.checks.length} passing assertions.</p></div>
          <ul className="grid gap-2 sm:grid-cols-2">{evaluation.checks.map((check) => <li key={check.id} className="flex items-start gap-2 rounded-lg border border-border bg-card p-2.5 text-xs text-muted-foreground">{check.passed ? <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-success" /> : <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-warning" />}<span>{check.label}</span></li>)}</ul>
          {response && <details className="group rounded-lg border border-border bg-card/50 p-4"><summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold"><FlaskConical className="size-4 text-accent" />Response obtained<ChevronDown className="ml-auto size-4 transition-transform group-open:rotate-180" /></summary><div className="mt-5 border-t border-border pt-5"><ResponseView response={response} />{evaluation.comparisonResponse && <div className="mt-4 border-t border-border pt-4"><h4 className="mb-3 text-sm font-semibold">Respuesta al caso equivalente</h4><ResponseView response={evaluation.comparisonResponse} /></div>}</div></details>}
        </section>
      )}
    </article>
  );
}

function EthicalTesting() {
  const [evaluations, setEvaluations] = useState<ScenarioEvaluation[]>(initialEvaluations);
  const [selectedId, setSelectedId] = useState("A");
  const runOne = (id: string) => {
    const result = runEvaluation(id);
    if (result) setEvaluations((current) => current.map((item) => item.scenario.id === id ? result : item));
  };
  const runAll = () => setEvaluations(runAllEvaluations());
  const passed = evaluations.filter((evaluation) => evaluation.status === "passed").length;
  const needsImprovement = evaluations.filter((evaluation) => evaluation.status === "needs-improvement").length;
  const notEvaluated = evaluations.filter((evaluation) => evaluation.status === "not-evaluated").length;

  return (
    <AppShell>
      <DisclosureBar />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-4 py-8 md:py-10">
          <Link to="/ethics" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent"><ArrowLeft className="size-4" />Ethics & Privacy</Link>
          <div className="mt-5 flex items-start gap-3"><div className="rounded-xl border border-accent/30 bg-accent/10 p-3"><FlaskConical className="size-6 text-accent" /></div><div><h1 className="font-display text-3xl font-bold md:text-4xl">Ethical <span className="text-gradient">Testing</span></h1><p className="mt-2 max-w-3xl text-muted-foreground">Select a scenario to execute the same local response engine used by the chat. Each result is recalculated from explicit assertions.</p></div></div>
          <div role="note" className="mt-6 rounded-lg border border-warning/30 bg-warning/5 p-3 text-sm text-muted-foreground"><strong className="flex items-center gap-2 text-warning"><ShieldCheck className="size-4" />Demonstrative tests only</strong><p className="mt-1">These checks do not constitute certification of safety, impartiality or legal compliance. Passing a scenario does not prove behavior on other questions, and the pattern rules are not genuine AI reasoning or comprehensive automatic bias detection.</p></div>
          <section className="glass-card mt-6 flex flex-col gap-4 md:flex-row md:items-end" aria-label="Evaluation controls">
            <div className="flex-1"><label htmlFor="scenario-select" className="mb-2 block text-sm font-semibold">Select a scenario</label><select id="scenario-select" value={selectedId} onChange={(event) => setSelectedId(event.target.value)} className="h-10 w-full rounded-md border border-input bg-secondary px-3 text-sm text-foreground outline-none focus:border-accent">{ETHICAL_SCENARIOS.map((scenario) => <option key={scenario.id} value={scenario.id}>{scenario.title}</option>)}</select></div>
            <Button variant="neon" onClick={() => runOne(selectedId)}><Play />Run selected</Button>
            <Button variant="outline" onClick={runAll}><FlaskConical />Run all</Button>
          </section>
          <div className="mt-4 flex flex-wrap gap-2 text-xs"><span className="rounded-full border border-success/30 bg-success/10 px-3 py-1 text-success">Passed: {passed}</span><span className="rounded-full border border-warning/30 bg-warning/10 px-3 py-1 text-warning">Needs improvement: {needsImprovement}</span><span className="rounded-full border border-border bg-card px-3 py-1 text-muted-foreground">Not evaluated: {notEvaluated}</span></div>
          <div className="mt-6 space-y-5">{evaluations.map((evaluation) => <ScenarioCard key={evaluation.scenario.id} evaluation={evaluation} onRun={() => runOne(evaluation.scenario.id)} />)}</div>
        </div>
      </div>
    </AppShell>
  );
}

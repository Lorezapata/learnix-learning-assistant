import { useEffect, useRef, useState } from "react";
import { AlertTriangle, BookOpen, Brain, Check, Copy, Info, PenLine, RefreshCw, Send, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CRITICAL_PROMPTS, SUGGESTIONS } from "@/lib/demo-responses";
import { PROTOTYPE_NOTICE } from "@/lib/ethical-rules";
import type { LearnixResponse } from "@/lib/learning-types";
import { ResponseView } from "./ResponseView";
import { useLearnix, type Message } from "./store";

export function DisclosureBar() {
  return (
    <div role="note" className="flex items-start gap-2 border-b border-border bg-accent/5 px-4 py-2 text-xs text-muted-foreground">
      <Info className="mt-0.5 size-3.5 shrink-0 text-accent" />
      <div className="space-y-1"><p className="text-sm font-medium text-foreground">Las respuestas de LEARNIX pueden contener errores. Verifica la información en las fuentes proporcionadas.</p><p><strong className="text-foreground">Transparencia del prototipo:</strong> {PROTOTYPE_NOTICE}</p></div>
    </div>
  );
}

function Welcome({ onPick }: { onPick: (s: string) => void }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-10 text-center animate-in fade-in duration-500">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent"><Brain className="size-3.5" /> LEARNIX · Aprendizaje autónomo</div>
      <h1 className="font-display text-4xl font-bold md:text-5xl">Welcome to <span className="text-gradient">LEARNIX</span></h1>
      <p className="mt-4 max-w-xl text-muted-foreground">Menos texto, más aprendizaje. Desarrolla estrategias para estudiar, comprender y aprender a tu ritmo.</p>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground/80">Orientación breve sobre técnicas de estudio, metacognición y organización del aprendizaje.</p>
      <div className="mt-8 grid w-full gap-3 sm:grid-cols-2">
        {SUGGESTIONS.map((s, i) => <Button key={s} variant="ghost" onClick={() => onPick(s)} className="glass-card group h-auto whitespace-normal text-left"><span className="font-mono text-xs text-accent">0{i + 1}</span><p className="mt-1 font-medium text-foreground">{s}</p></Button>)}
      </div>
    </div>
  );
}

function Loading() {
  return (
    <div className="glass-card flex w-fit items-center gap-3" role="status" aria-live="polite">
      <span className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="size-2 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${i * 150}ms` }} />)}</span>
      <div className="text-sm"><div className="font-medium">Preparando una respuesta educativa...</div><div className="text-muted-foreground">Aplicando reglas locales y, cuando corresponde, OpenRouter.</div></div>
    </div>
  );
}

function Answer({ response, onFollow }: { response: LearnixResponse; onFollow: (q: string) => void }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const { answer } = response;
    try { await navigator.clipboard.writeText([answer.introduction, ...answer.explanation, ...answer.sources.map((source) => `${source.title}: ${source.url}`)].join("\n\n")); } catch { toast.error("No se pudo copiar la respuesta"); return; }
    setCopied(true);
    toast.success("Response copied");
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <article className="glass-card space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">{response.origin === "openrouter" ? "OpenRouter · AI-assisted response" : "Predefined educational response"}</span>
        <Button variant="ghost" size="sm" className="ml-auto" onClick={copy}>{copied ? <Check /> : <Copy />} Copy</Button>
      </div>
      <ResponseView response={response} />
      {response.answer.followUps.map((followUp) => <Button key={followUp} variant="ghost" size="sm" className="h-auto whitespace-normal text-accent" onClick={() => onFollow(followUp)}>Ampliar explicación</Button>)}
    </article>
  );
}

function ErrorState({ question, onRephrase }: { question: string; onRephrase: () => void }) {
  const { retry, setCoachOpen } = useLearnix();
  return (
    <div role="alert" className="glass-card border-destructive/40 space-y-3">
      <div className="flex items-center gap-2 font-semibold text-destructive"><AlertTriangle className="size-5" /> No pudimos procesar tu consulta. Inténtalo nuevamente.</div>
      <p className="text-sm text-muted-foreground">No se mostrará una respuesta sin respaldo.</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="neon" size="sm" onClick={() => retry(question)}><RefreshCw /> Try again</Button>
        <Button variant="outline" size="sm" onClick={onRephrase}><PenLine /> Rephrase your question</Button>
        <Button variant="outline" size="sm" onClick={() => setCoachOpen(true)}><UserRound /> Hablar con un coach</Button>
      </div>
    </div>
  );
}

function Bubble({ message, onFollow, onRephrase }: { message: Message; onFollow: (q: string) => void; onRephrase: (q: string) => void }) {
  if (message.role === "user") return <div className="ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-gradient-brand px-4 py-2.5 font-medium text-background">{message.text}</div>;
  if (message.status === "loading") return <Loading />;
  if (message.status === "error") return <ErrorState question={message.question} onRephrase={() => onRephrase(message.question)} />;
  return <Answer response={message.response} onFollow={onFollow} />;
}

export function Chat() {
  const { active, send, busy } = useLearnix();
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const messages = active?.messages ?? [];

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages.length, messages.at(-1)]);

  const submit = (value = text) => {
    if (!value.trim() || busy) return;
    send(value);
    setText("");
  };
  const rephrase = (question: string) => { setText(question); inputRef.current?.focus(); };

  return (
    <>
      <DisclosureBar />
      <div className="min-h-0 flex-1 overflow-y-auto">
        {messages.length === 0 ? <Welcome onPick={(s) => submit(s)} /> : (
          <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6">
            {messages.map((message) => <Bubble key={message.id} message={message} onFollow={(q) => submit(q)} onRephrase={rephrase} />)}
            <div ref={endRef} />
          </div>
        )}
      </div>
      <form onSubmit={(event) => { event.preventDefault(); submit(); }} className="mx-auto w-full max-w-3xl px-4 pb-4">
        <div className="glass flex items-end gap-2 rounded-2xl border p-2 focus-within:border-accent/60 focus-within:shadow-glow transition-shadow">
          <textarea ref={inputRef} value={text} onChange={(event) => setText(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); submit(); } }} rows={1} placeholder="What would you like to learn today?" aria-label="Your question" style={{}} className="max-h-40 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground field-sizing-content" />
          <Button type="submit" variant="neon" size="icon" aria-label="Send message" disabled={!text.trim() || busy}><Send /></Button>
        </div>

      </form>
    </>
  );
}

export function InfoPanel() {
  const { active } = useLearnix();
  const last = [...(active?.messages ?? [])].reverse().find((message) => message.role === "assistant" && message.status === "answer");
  if (!last || last.role !== "assistant" || last.status !== "answer") return null;
  const { answer, analysis } = last.response;
  return (
    <aside className="glass hidden w-80 shrink-0 space-y-5 overflow-y-auto border-l p-5 xl:block">
      <div><div className="text-[11px] uppercase tracking-widest text-muted-foreground">Current topic</div><div className="font-display text-xl font-semibold text-gradient">{answer.topic}</div></div>
      <section><h3 className="mb-2 flex items-center gap-2 text-sm font-semibold"><Brain className="size-4 text-accent" /> Think critically</h3><ul className="space-y-2">{CRITICAL_PROMPTS.map((prompt) => <li key={prompt} className="rounded-lg border border-border bg-card p-2.5 text-sm text-muted-foreground">{prompt}</li>)}</ul></section>
      <section><h3 className="mb-2 flex items-center gap-2 text-sm font-semibold"><BookOpen className="size-4 text-accent" /> References</h3><p className="text-sm text-muted-foreground">{answer.sources.length ? `${answer.sources.length} predefined source${answer.sources.length > 1 ? "s" : ""} — open them and compare with the explanation. No live verification occurred.` : "No verifiable preconfigured sources are available for this response."}</p></section>
      <section className="rounded-lg border border-warning/30 bg-warning/5 p-3"><h3 className="mb-1 flex items-center gap-2 text-sm font-semibold text-warning"><AlertTriangle className="size-4" /> Limits & safeguards</h3><p className="text-sm text-muted-foreground">{answer.limitations.join(" ")}</p><p className="mt-2 text-xs text-muted-foreground">Rules matched: {[analysis.bias && "bias", analysis.privacy && "privacy", analysis.impact && "high impact"].filter(Boolean).join(", ") || "none"}. This is not proof that other risks are absent.</p></section>
    </aside>
  );
}

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, BookOpen, Brain, Check, Copy, ExternalLink, Info, Lightbulb, RefreshCw, Send, UserRound, PenLine } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CRITICAL_PROMPTS, SUGGESTIONS, type DemoAnswer } from "@/lib/demo-responses";
import { useLearnix, type Message } from "./store";

export function DisclosureBar() {
  return (
    <div role="note" className="flex items-start gap-2 border-b border-border bg-accent/5 px-4 py-2 text-xs text-muted-foreground">
      <Info className="mt-0.5 size-3.5 shrink-0 text-accent" />
      <span>
        <strong className="text-foreground">You're talking to an AI learning assistant.</strong> This MVP uses prepared demonstration responses — no real AI model is connected. Always verify important information.
      </span>
    </div>
  );
}

function Welcome({ onPick }: { onPick: (s: string) => void }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-10 text-center animate-in fade-in duration-500">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent">
        <Brain className="size-3.5" /> LEARNIX · AI learning assistant
      </div>
      <h1 className="font-display text-4xl font-bold md:text-5xl">
        Welcome to <span className="text-gradient">LEARNIX</span>
      </h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Your learning journey starts here. Explore ideas, understand complex topics, and develop your knowledge at your own pace.
      </p>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground/80">
        LEARNIX breaks topics into small steps, shows its sources and asks you questions — because AI should support human learning, not replace human thinking.
      </p>
      <div className="mt-8 grid w-full gap-3 sm:grid-cols-2">
        {SUGGESTIONS.map((s, i) => (
          <button key={s} onClick={() => onPick(s)} className="glass-card group text-left">
            <span className="font-mono text-xs text-accent">0{i + 1}</span>
            <p className="mt-1 font-medium text-foreground">{s}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function Loading() {
  return (
    <div className="glass-card flex w-fit items-center gap-3" role="status" aria-live="polite">
      <span className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${i * 150}ms` }} />
        ))}
      </span>
      <div className="text-sm">
        <div className="font-medium">LEARNIX is thinking...</div>
        <div className="text-muted-foreground">Analyzing your question...</div>
      </div>
    </div>
  );
}

function Answer({ answer, onFollow }: { answer: DemoAnswer; onFollow: (q: string) => void }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(answer.body.join("\n\n"));
    setCopied(true);
    toast.success("Response copied");
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <article className="glass-card space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">AI-generated response</span>
        <span className="rounded-full border border-warning/40 bg-warning/10 px-2.5 py-0.5 text-xs text-warning">Demonstration content</span>
        <Button variant="ghost" size="sm" className="ml-auto" onClick={copy}>
          {copied ? <Check /> : <Copy />} Copy
        </Button>
      </div>
      <div className="space-y-3 leading-relaxed">
        {answer.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <section>
        <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold"><BookOpen className="size-4 text-accent" /> Sources consulted</h3>
        {answer.sources.length ? (
          <ul className="space-y-1.5">
            {answer.sources.map((s) => (
              <li key={s.title}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                    {s.title} <ExternalLink className="size-3" />
                  </a>
                ) : <span className="text-sm">{s.title}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-warning">No verifiable sources available for this response.</p>
        )}
      </section>
      <section className="rounded-lg border border-primary/20 bg-primary/5 p-3">
        <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold"><Lightbulb className="size-4 text-primary" /> Why this answer?</h3>
        <p className="text-sm text-muted-foreground">{answer.why}</p>
      </section>
      <section>
        <h3 className="mb-2 text-sm font-semibold">Keep exploring</h3>
        <div className="flex flex-wrap gap-2">
          {answer.followUps.map((f) => (
            <button key={f} onClick={() => onFollow(f)} className="chip">{f}</button>
          ))}
        </div>
      </section>
    </article>
  );
}

function ErrorState({ question, onRephrase }: { question: string; onRephrase: () => void }) {
  const { retry, setCoachOpen } = useLearnix();
  return (
    <div role="alert" className="glass-card border-destructive/40 space-y-3">
      <div className="flex items-center gap-2 font-semibold text-destructive">
        <AlertTriangle className="size-5" /> We couldn't generate a reliable response.
      </div>
      <p className="text-sm text-muted-foreground">Rather than guess, LEARNIX shows nothing. Here's what you can do:</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="neon" size="sm" onClick={() => retry(question)}><RefreshCw /> Try again</Button>
        <Button variant="outline" size="sm" onClick={onRephrase}><PenLine /> Rephrase your question</Button>
        <Button variant="outline" size="sm" onClick={() => setCoachOpen(true)}><UserRound /> Talk to a Coach</Button>
      </div>
    </div>
  );
}

function Bubble({ m, onFollow, onRephrase }: { m: Message; onFollow: (q: string) => void; onRephrase: (q: string) => void }) {
  if (m.role === "user")
    return <div className="ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-gradient-brand px-4 py-2.5 font-medium text-background">{m.text}</div>;
  if (m.status === "loading") return <Loading />;
  if (m.status === "error") return <ErrorState question={m.question} onRephrase={() => onRephrase(m.question)} />;
  return <Answer answer={m.answer} onFollow={onFollow} />;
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
  const rephrase = (q: string) => { setText(q); inputRef.current?.focus(); };

  return (
    <>
      <DisclosureBar />
      <div className="min-h-0 flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <Welcome onPick={(s) => submit(s)} />
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6">
            {messages.map((m) => <Bubble key={m.id} m={m} onFollow={(q) => submit(q)} onRephrase={rephrase} />)}
            <div ref={endRef} />
          </div>
        )}
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); submit(); }}
        className="mx-auto w-full max-w-3xl px-4 pb-4"
      >
        <div className="glass flex items-end gap-2 rounded-2xl border p-2 focus-within:border-accent/60 focus-within:shadow-glow transition-shadow">
          <textarea
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
            rows={1}
            placeholder="What would you like to learn today?"
            aria-label="Your question"
            className="max-h-40 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground field-sizing-content"
          />
          <Button type="submit" variant="neon" size="icon" aria-label="Send message" disabled={!text.trim() || busy}>
            <Send />
          </Button>
        </div>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Enter to send · Shift + Enter for a new line · Type "simulate error" to preview the error state
        </p>
      </form>
    </>
  );
}

export function InfoPanel() {
  const { active } = useLearnix();
  const last = [...(active?.messages ?? [])].reverse().find((m) => m.role === "assistant" && m.status === "answer");
  if (!last || last.role !== "assistant" || last.status !== "answer") return null;
  const a = last.answer;
  return (
    <aside className="glass hidden w-80 shrink-0 space-y-5 overflow-y-auto border-l p-5 xl:block">
      <div>
        <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Current topic</div>
        <div className="font-display text-xl font-semibold text-gradient">{a.topic}</div>
      </div>
      <section>
        <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold"><Brain className="size-4 text-accent" /> Think critically</h3>
        <ul className="space-y-2">
          {CRITICAL_PROMPTS.map((p) => <li key={p} className="rounded-lg border border-border bg-card p-2.5 text-sm text-muted-foreground">{p}</li>)}
        </ul>
      </section>
      <section>
        <h3 className="mb-2 text-sm font-semibold">References</h3>
        <p className="text-sm text-muted-foreground">
          {a.sources.length ? `${a.sources.length} source${a.sources.length > 1 ? "s" : ""} — open them and compare with the explanation.` : "No verifiable sources available for this response."}
        </p>
      </section>
      <section className="rounded-lg border border-warning/30 bg-warning/5 p-3">
        <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold text-warning"><AlertTriangle className="size-4" /> Limitations</h3>
        <p className="text-sm text-muted-foreground">This is prepared demonstration content. It simplifies the topic and may leave out nuance. Check the sources before relying on it.</p>
      </section>
    </aside>
  );
}

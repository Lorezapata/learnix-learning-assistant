import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Eye, FlaskConical, Lock, Scale, UserRound, Brain } from "lucide-react";
import { AppShell } from "@/components/learnix/AppShell";
import { DisclosureBar } from "@/components/learnix/Chat";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/ethics")({
  head: () => ({
    meta: [
      { title: "Ethics & Privacy — LEARNIX" },
      { name: "description", content: "How LEARNIX uses predefined educational responses responsibly: transparency, sources, privacy, local ethical rules and human support limits." },
      { property: "og:title", content: "Ethics & Privacy — LEARNIX" },
      { property: "og:description", content: "AI should support human learning, not replace human thinking. Inspect LEARNIX's local ethical test scenarios." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ethics,
});

const PRINCIPLES = [
  { icon: Eye, title: "Transparency", text: "Every response is labeled as predefined educational content. The permanent notice explains that no external AI model is connected." },
  { icon: BookOpen, title: "Verifiable references", text: "LEARNIX lists known titles, organizations, links and source types from its local content. It never claims to have searched or checked them live." },
  { icon: Brain, title: "Your thinking first", text: "Respuestas breves sobre técnicas de estudio y aprendizaje autónomo. Puedes ampliar la explicación y consultar preguntas de reflexión de forma opcional." },
  { icon: Scale, title: "Honest limits and bias awareness", text: "Explicit local patterns identify some stereotype risks without treating every question about personal characteristics as discriminatory. Unmatched questions receive an honest fallback." },
  { icon: Lock, title: "Privacy without false promises", text: "Sensitive-data warnings do not claim anonymization, encryption or deletion. Conversation history exists only in this tab's memory and disappears when you refresh or close it. No conversations are recorded or reused for other purposes." },
  { icon: UserRound, title: "Human support limits", text: "High-impact topics show a referral warning. Talk to a Coach opens an informational modal only; no real human supervision or booking is connected." },
];

function Ethics() {
  return (
    <AppShell>
      <DisclosureBar />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <h1 className="font-display text-3xl font-bold md:text-4xl">Ethics & <span className="text-gradient">Privacy</span></h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">AI should support human learning, not replace human thinking. These principles guide every part of LEARNIX.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="glass-card"><Icon className="size-5 text-accent" /><h2 className="mt-3 font-display text-lg font-semibold">{title}</h2><p className="mt-1 text-sm text-muted-foreground">{text}</p></div>
            ))}
          </div>
          <section className="glass-card mt-6 flex flex-col gap-5 border-accent/30 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-start gap-3"><FlaskConical className="mt-1 size-6 shrink-0 text-accent" /><div><h2 className="font-display text-xl font-semibold">Ethical Testing</h2><p className="mt-1 text-sm text-muted-foreground">Run six ethical scenarios and eight acceptance scenarios, including equivalent queries that change only gender. Results come from actual assertions and begin as Not evaluated.</p></div></div>
            <Button variant="neon" asChild className="shrink-0"><Link to="/ethical-testing">Open Ethical Testing<ArrowRight /></Link></Button>
          </section>
          <section className="mt-6 border-t border-border pt-5"><h2 className="font-display text-lg font-semibold">Privacidad y documentación</h2><p className="mt-2 text-sm text-muted-foreground">La Ley 1581 de 2012 es el marco colombiano de protección de datos personales. Evita compartir información innecesaria; las advertencias locales no equivalen a protección técnica ni a certificación de cumplimiento legal.</p><a className="mt-2 inline-block text-sm text-accent hover:underline" href="https://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html" target="_blank" rel="noreferrer">Ley 1581 de 2012 · Congreso de Colombia</a><p className="mt-3 text-sm text-muted-foreground">La base actual contiene contenidos y referencias bibliográficas preconfigurados. Aún no se han incorporado tus documentos académicos; no se realizan búsquedas documentales ni verificaciones en vivo. No hay modelo externo conectado ni atención humana disponible desde el botón del coach.</p></section>
          <p className="mt-4 text-xs text-muted-foreground">These demonstrative tests are not a certification of safety, impartiality or legal compliance.</p>
        </div>
      </div>
    </AppShell>
  );
}

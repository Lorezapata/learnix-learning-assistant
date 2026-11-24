import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Eye, Lock, Scale, UserRound, Brain } from "lucide-react";
import { AppShell } from "@/components/learnix/AppShell";
import { DisclosureBar } from "@/components/learnix/Chat";

export const Route = createFileRoute("/ethics")({
  head: () => ({
    meta: [
      { title: "Ethics & Privacy — LEARNIX" },
      { name: "description", content: "How LEARNIX uses AI responsibly: transparency, verifiable sources, privacy and human support." },
      { property: "og:title", content: "Ethics & Privacy — LEARNIX" },
      { property: "og:description", content: "AI should support human learning, not replace human thinking." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ethics,
});

const PRINCIPLES = [
  { icon: Eye, title: "Transparency", text: "Every response is labeled as AI-generated. In this MVP, all answers are prepared demonstration content and no AI model is connected." },
  { icon: BookOpen, title: "Verifiable sources", text: "LEARNIX never invents citations. When no reliable source exists, it says so plainly." },
  { icon: Brain, title: "Your thinking first", text: "Answers break topics into steps and end with questions, so you build understanding instead of copying answers." },
  { icon: Scale, title: "Honest limits", text: "When a reliable answer can't be produced, LEARNIX shows an error instead of a guess." },
  { icon: Lock, title: "Privacy", text: "This version stores nothing: conversations live only in your browser tab and disappear when you close it." },
  { icon: UserRound, title: "Human support", text: "A learning coach is always one click away for when you need a person, not a program." },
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
              <div key={title} className="glass-card">
                <Icon className="size-5 text-accent" />
                <h2 className="mt-3 font-display text-lg font-semibold">{title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

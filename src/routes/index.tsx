import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/learnix/AppShell";
import { Chat, InfoPanel } from "@/components/learnix/Chat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LEARNIX — Learning Assistant" },
      { name: "description", content: "Learn at your own pace. Think for yourself. An ethical AI learning assistant that shows sources and builds critical thinking." },
      { property: "og:title", content: "LEARNIX — Learning Assistant" },
      { property: "og:description", content: "Learn at your own pace. Think for yourself." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <AppShell aside={<InfoPanel />}>
      <Chat />
    </AppShell>
  );
}

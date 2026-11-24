import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { ERROR_TRIGGER, findDemoAnswer, type DemoAnswer } from "@/lib/demo-responses";

export type Message =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; status: "loading" }
  | { id: string; role: "assistant"; status: "answer"; answer: DemoAnswer }
  | { id: string; role: "assistant"; status: "error"; question: string };

export type Conversation = { id: string; title: string; messages: Message[] };

type Ctx = {
  conversations: Conversation[];
  activeId: string | null;
  active: Conversation | null;
  coachOpen: boolean;
  setCoachOpen: (v: boolean) => void;
  newConversation: () => void;
  select: (id: string) => void;
  send: (text: string) => void;
  retry: (question: string) => void;
  busy: boolean;
};

const LearnixContext = createContext<Ctx | null>(null);
const uid = () => Math.random().toString(36).slice(2, 10);

const SEED: Conversation[] = [
  {
    id: "seed-1",
    title: "What is CSS specificity?",
    messages: [
      { id: "s1", role: "user", text: "What is CSS specificity?" },
      { id: "s2", role: "assistant", status: "answer", answer: findDemoAnswer("css") },
    ],
  },
  {
    id: "seed-2",
    title: "How to verify a news claim",
    messages: [
      { id: "s3", role: "user", text: "How do I verify a news claim?" },
      { id: "s4", role: "assistant", status: "answer", answer: findDemoAnswer("verify") },
    ],
  },
];

export function LearnixProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>(SEED);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [coachOpen, setCoachOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const activeRef = useRef<string | null>(null);
  activeRef.current = activeId;

  const update = (id: string, fn: (m: Message[]) => Message[]) =>
    setConversations((cs) => cs.map((c) => (c.id === id ? { ...c, messages: fn(c.messages) } : c)));

  const respond = useCallback((convId: string, question: string) => {
    const loadingId = uid();
    setBusy(true);
    update(convId, (m) => [...m, { id: loadingId, role: "assistant", status: "loading" }]);
    setTimeout(() => {
      const next: Message = ERROR_TRIGGER.test(question)
        ? { id: loadingId, role: "assistant", status: "error", question }
        : { id: loadingId, role: "assistant", status: "answer", answer: findDemoAnswer(question) };
      update(convId, (m) => m.map((x) => (x.id === loadingId ? next : x)));
      setBusy(false);
    }, 1600);
  }, []);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text) return;
      let convId = activeRef.current;
      const userMsg: Message = { id: uid(), role: "user", text };
      if (!convId) {
        convId = uid();
        const conv: Conversation = { id: convId, title: text.slice(0, 48), messages: [userMsg] };
        setConversations((cs) => [conv, ...cs]);
        setActiveId(convId);
        activeRef.current = convId;
      } else {
        update(convId, (m) => [...m, userMsg]);
      }
      respond(convId, text);
    },
    [respond],
  );

  const retry = useCallback(
    (question: string) => {
      const id = activeRef.current;
      if (!id) return;
      update(id, (m) => m.filter((x) => !(x.role === "assistant" && x.status === "error")));
      respond(id, question.replace(ERROR_TRIGGER, "").trim() || "explain");
    },
    [respond],
  );

  const active = conversations.find((c) => c.id === activeId) ?? null;

  return (
    <LearnixContext.Provider
      value={{
        conversations, activeId, active, coachOpen, setCoachOpen, busy, send, retry,
        newConversation: () => setActiveId(null),
        select: setActiveId,
      }}
    >
      {children}
    </LearnixContext.Provider>
  );
}

export function useLearnix() {
  const c = useContext(LearnixContext);
  if (!c) throw new Error("useLearnix must be used inside LearnixProvider");
  return c;
}

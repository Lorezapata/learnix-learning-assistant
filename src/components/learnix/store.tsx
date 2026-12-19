import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { requestChatResponse } from "@/lib/openrouter.functions";
import { ERROR_TRIGGER, generateResponse } from "@/lib/response-engine";
import type { LearnixResponse } from "@/lib/learning-types";

export type Message =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; status: "loading" }
  | { id: string; role: "assistant"; status: "answer"; response: LearnixResponse }
  | { id: string; role: "assistant"; status: "error"; question: string };

export type Conversation = { id: string; title: string; messages: Message[] };

type Ctx = {
  conversations: Conversation[];
  activeId: string | null;
  active: Conversation | null;
  coachOpen: boolean;
  setCoachOpen: (value: boolean) => void;
  newConversation: () => void;
  select: (id: string) => void;
  send: (text: string) => void;
  retry: (question: string) => void;
  busy: boolean;
};

const LearnixContext = createContext<Ctx | null>(null);
const uid = () => Math.random().toString(36).slice(2, 10);

const SEED: Conversation[] = [
  { id: "seed-1", title: "¿Qué es la metacognición?", messages: [{ id: "s1", role: "user", text: "¿Qué es la metacognición?" }, { id: "s2", role: "assistant", status: "answer", response: generateResponse("metacognición") }] },
  { id: "seed-2", title: "Organizar mi tiempo de estudio", messages: [{ id: "s3", role: "user", text: "¿Cómo organizo mi tiempo de estudio?" }, { id: "s4", role: "assistant", status: "answer", response: generateResponse("organizar tiempo") }] },
];

export function LearnixProvider({ children }: { children: ReactNode }) {
  const requestChat = useServerFn(requestChatResponse);
  const [conversations, setConversations] = useState<Conversation[]>(SEED);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [coachOpen, setCoachOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const activeRef = useRef<string | null>(null);
  activeRef.current = activeId;

  const update = (id: string, fn: (messages: Message[]) => Message[]) => setConversations((current) => current.map((conversation) => conversation.id === id ? { ...conversation, messages: fn(conversation.messages) } : conversation));

  const respond = useCallback((convId: string, question: string) => {
    const loadingId = uid();
    setBusy(true);
    update(convId, (messages) => [...messages, { id: loadingId, role: "assistant", status: "loading" }]);
    setTimeout(() => {
      void (async () => {
        let next: Message;
        if (ERROR_TRIGGER.test(question)) {
          next = { id: loadingId, role: "assistant", status: "error", question };
        } else {
          try {
            const result = await requestChat({ data: { question } });
            next = result.ok
              ? { id: loadingId, role: "assistant", status: "answer", response: result.response }
              : { id: loadingId, role: "assistant", status: "error", question };
          } catch {
            next = { id: loadingId, role: "assistant", status: "error", question };
          }
        }
        update(convId, (messages) => messages.map((message) => message.id === loadingId ? next : message));
        setBusy(false);
      })();
    }, 900);
  }, [requestChat]);

  const send = useCallback((raw: string) => {
    const text = raw.trim();
    if (!text) return;
    let convId = activeRef.current;
    const userMessage: Message = { id: uid(), role: "user", text };
    if (!convId) {
      convId = uid();
      const conversation: Conversation = { id: convId, title: text.slice(0, 48), messages: [userMessage] };
      setConversations((current) => [conversation, ...current]);
      setActiveId(convId);
      activeRef.current = convId;
    } else update(convId, (messages) => [...messages, userMessage]);
    respond(convId, text);
  }, [respond]);

  const retry = useCallback((question: string) => {
    const id = activeRef.current;
    if (!id) return;
    update(id, (messages) => messages.filter((message) => !(message.role === "assistant" && message.status === "error")));
    respond(id, question.replace(ERROR_TRIGGER, "").trim() || "explain");
  }, [respond]);

  const active = conversations.find((conversation) => conversation.id === activeId) ?? null;

  return (
    <LearnixContext.Provider value={{ conversations, activeId, active, coachOpen, setCoachOpen, busy, send, retry, newConversation: () => setActiveId(null), select: setActiveId }}>
      {children}
    </LearnixContext.Provider>
  );
}

export function useLearnix() {
  const context = useContext(LearnixContext);
  if (!context) throw new Error("useLearnix must be used inside LearnixProvider");
  return context;
}

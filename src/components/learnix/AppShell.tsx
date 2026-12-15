import { Link, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { FlaskConical, Menu, MessageSquare, Plus, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { useLearnix } from "./store";

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { conversations, activeId, newConversation, select, setCoachOpen } = useLearnix();
  const navigate = useNavigate();
  const go = (fn: () => void) => { fn(); navigate({ to: "/" }); onNavigate?.(); };

  return (
    <div className="flex h-full flex-col gap-5 p-4">
      <Logo />
      <Button variant="neon" onClick={() => go(newConversation)} className="w-full justify-start">
        <Plus /> New conversation
      </Button>
      <nav className="flex flex-col gap-1">
        <Link to="/" onClick={onNavigate} className="nav-item" activeProps={{ className: "nav-item-active" }} activeOptions={{ exact: true }}>
          <Sparkles className="size-4" /> Learning Assistant
        </Link>
      </nav>
      <div className="min-h-0 flex-1">
        <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Conversation History</div>
        <ul className="flex max-h-full flex-col gap-0.5 overflow-y-auto">
          {conversations.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => go(() => select(c.id))}
                className={cn("nav-item w-full text-left", c.id === activeId && "nav-item-active")}
              >
                <MessageSquare className="size-3.5 shrink-0" />
                <span className="truncate">{c.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2 border-t border-border pt-4">
        <Link to="/ethics" onClick={onNavigate} className="nav-item" activeProps={{ className: "nav-item-active" }}>
          <ShieldCheck className="size-4" /> Ethics & Privacy
        </Link>
        <Link to="/ethical-testing" onClick={onNavigate} className="nav-item" activeProps={{ className: "nav-item-active" }}>
          <FlaskConical className="size-4" /> Ethical Testing
        </Link>
        <Button variant="outline" onClick={() => { setCoachOpen(true); onNavigate?.(); }} className="w-full justify-start">
          <UserRound /> Talk to a Coach
        </Button>
      </div>
    </div>
  );
}

function CoachDialog() {
  const { coachOpen, setCoachOpen } = useLearnix();
  return (
    <Dialog open={coachOpen} onOpenChange={setCoachOpen}>
      <DialogContent className="glass">
        <DialogHeader>
          <DialogTitle className="font-display">Talk to a human coach</DialogTitle>
          <DialogDescription>
            Sometimes the best help comes from a person. Learning coaches can help you plan your studies, discuss difficult topics and check your understanding.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-lg border border-warning/40 bg-warning/10 p-3 text-sm text-warning">
          Este botón abre únicamente un aviso informativo: no conecta con una persona ni permite reservar atención. Para recibir orientación real, contacta con un tutor o profesional por tus propios medios. No se envía información desde este aviso.
        </div>
        <Button variant="neon" onClick={() => setCoachOpen(false)}>Got it</Button>
      </DialogContent>
    </Dialog>
  );
}

export function AppShell({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="app-bg flex h-dvh overflow-hidden text-foreground">
      <aside className="glass hidden w-72 shrink-0 border-r lg:block">
        <SidebarContent />
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="glass w-72 p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SidebarContent onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-border px-4 py-3 lg:hidden">
          <Button variant="ghost" size="icon" aria-label="Open navigation" onClick={() => setOpen(true)}>
            <Menu />
          </Button>
          <Logo />
        </header>
        <div className="flex min-h-0 flex-1">
          <main className="flex min-w-0 flex-1 flex-col">{children}</main>
          {aside}
        </div>
      </div>
      <CoachDialog />
    </div>
  );
}

import type { Metadata } from "next";
import {
  Calendar,
  ArrowUpRight,
  UserPlus,
  Sunrise,
  MessagesSquare,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { WingsSlackDemo } from "@/components/WingsSlackDemo";
import { RevealFrom } from "@/components/motion/RevealFrom";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = {
  title: "The Wings · Greenroom in the flow of work",
};

const TRIGGERS: {
  tag: string;
  when: string;
  does: string;
  Icon: LucideIcon;
}[] = [
  {
    tag: "New manager",
    Icon: UserPlus,
    when: "First 1:1 with a report lands on the calendar",
    does: "Nudges a 30-minute prep before the meeting.",
  },
  {
    tag: "Return from leave",
    Icon: Sunrise,
    when: "A return date arrives after extended leave",
    does: "Offers a gentle re-onboarding running order, week one.",
  },
  {
    tag: "Hard conversation",
    Icon: MessagesSquare,
    when: "A meeting titled like a tough talk is booked",
    does: "Surfaces the prep worksheet the day before.",
  },
  {
    tag: "Skill gap",
    Icon: Target,
    when: "A check-in flags a development need",
    does: "Drops one small first step into Slack, not a course list.",
  },
];

export default function WingsPage() {
  return (
    <div className="min-h-screen">
      <Masthead active="wings" />

      <main className="mx-auto max-w-5xl overflow-x-clip px-6 pb-24 pt-6">
        <span className="kicker text-green-deep">In the flow of work</span>
        <h1 className="display mt-3 text-[clamp(2.6rem,5.5vw,4rem)] leading-[1.0]">
          The Wings
        </h1>
        <p className="mt-5 max-w-reading text-lg leading-relaxed text-ink-soft">
          Development stalls when it lives somewhere you have to remember to
          visit. The fix is to reach people at the moment they already feel the
          need. Greenroom waits in the wings and steps out on a cue: a 1:1 on the
          calendar, a return from leave, a hard conversation booked. Same engine
          as The Show, surfaced where you already are.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          {/* Interactive Slack demo — slides in from the left */}
          <RevealFrom direction="left">
            <WingsSlackDemo />
          </RevealFrom>

          {/* Calendar trigger — slides in from the right */}
          <RevealFrom direction="right">
          <div className="rounded-card bg-ink p-6 text-bg sm:p-7">
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-bg/55">
              <Calendar className="h-4 w-4 text-green" />
              Calendar · tomorrow
            </div>
            <div className="mt-5 rounded-[16px] border border-bg/15 bg-bg/5 p-4">
              <div className="flex items-center gap-2 text-[12px] font-medium text-bg/55">
                <span className="h-2 w-2 rounded-full bg-green" />
                10:00 &ndash; 10:30
              </div>
              <div className="mt-1.5 font-semibold">1:1 with Priya Anand</div>
              <div className="text-[13px] text-bg/60">Recurring · weekly</div>
            </div>
            <p className="mt-5 text-[14px] leading-relaxed text-bg/75">
              The trigger is the moment, not the menu. A calendar event Greenroom
              already understands becomes the reason to reach out, so the prep
              arrives before you need it instead of waiting in a catalog you never
              open.
            </p>
          </div>
          </RevealFrom>
        </div>

        {/* Triggers */}
        <h2 className="kicker mb-3 mt-14">Cues that bring Greenroom out</h2>
        <Stagger inView className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRIGGERS.map((t) => (
            <StaggerItem key={t.tag} className="h-full">
              <div className="lift flex h-full flex-col rounded-card bg-card p-6">
                <span className="tile-icon mb-4 flex h-10 w-10 items-center justify-center rounded-[12px] bg-green/12 text-green-deep">
                  <t.Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-green-deep">
                  {t.tag}
                </div>
                <p className="mt-2 text-[14px] font-medium leading-snug text-ink">
                  {t.when}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {t.does}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Same engine — slides in from the left */}
        <RevealFrom direction="left" className="mt-6">
        <div className="rounded-card bg-green p-7 text-green-ink sm:p-9">
          <h2 className="display text-2xl">One engine, several doors</h2>
          <p className="mt-3 max-w-reading text-[15px] font-medium leading-relaxed">
            The web app, the Slack nudge, and the calendar prep are surfaces over
            the same retrieval and grounding core. Build the engine once, meet
            people through whatever door they already have open. It is the same
            two-surface pattern I shipped at Airbnb: one core, a web skin and a
            Slack skin.
          </p>
          <a
            href="/"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-green-ink underline decoration-green-ink/30 underline-offset-4 hover:decoration-green-ink"
          >
            See the engine on The Show
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        </RevealFrom>

        <p className="mt-8 max-w-reading text-[13px] leading-relaxed text-muted">
          The Slack and calendar cards above are illustrative. In production this
          is a Slack app plus a calendar integration over the existing engine;
          wiring those live is out of scope for the prototype, but the data
          contract and triggers are the same ones used here.
        </p>
      </main>
      <Footer />
    </div>
  );
}

import type { LibraryItem } from "./types";

/**
 * Strand People Development library.
 *
 * Strand is a fictional global streaming company. This is its curated,
 * governed development content. Greenroom answers only from these items, so the
 * RAG claim stays honest: nothing here, nothing in the answer.
 *
 * All content is illustrative and written for this prototype.
 */
export const LIBRARY: LibraryItem[] = [
  {
    id: "first-time-manager",
    title: "Your first 30 days as a manager",
    type: "Guide",
    minutes: 12,
    summary:
      "What changes the day you start managing people, and the three moves that set the tone.",
    body: `The first thing to accept is that your job changed shape. Your output is now your team's output, and the work that earns you credit is mostly invisible: setting context, removing blockers, noticing who is stuck before they say so.

In your first 30 days, do three things in order. First, run a one-on-one with each person where you ask more than you tell. Open with "what should I keep doing, start doing, and stop doing?" and write down the answers without defending anything. Second, name how you will work together: how often you meet, how decisions get made, what you want to hear about early. Third, find one blocker for one person and clear it in week one. A small, fast win buys you trust you can spend later.

Resist the urge to prove you are still the strongest individual contributor. The team does not need another teammate. They need someone who makes the path clear.`,
    tags: ["new manager", "transition", "first 90 days", "leadership basics"],
    url: "/library/first-time-manager",
  },
  {
    id: "one-on-ones",
    title: "Running one-on-ones people actually want",
    type: "Playbook",
    minutes: 9,
    summary:
      "A repeatable shape for 1:1s that surfaces real issues instead of status updates.",
    body: `A one-on-one is the employee's meeting, not yours. If you spend it reading status off a board, you already have that in your tracker. Use the time for the things a tracker cannot hold: what is draining them, where they want to grow, what they are avoiding.

Use a simple shape. Start with their agenda, not yours. Ask one question that invites a real answer, like "what felt heavy this week?" or "what are you putting off?" Spend the middle on whatever they raised. Save your items for the last five minutes, and keep them short.

Take notes in a shared doc so nothing repeats and nothing drops. End every session by agreeing on one thing each of you will do before next time. Hold the slot. Cancelling a one-on-one tells someone they matter less than whatever you moved it for.`,
    tags: ["one-on-ones", "1:1", "manager", "cadence", "trust"],
    url: "/library/one-on-ones",
  },
  {
    id: "feedback-giving",
    title: "Feedback that changes behavior",
    type: "Guide",
    minutes: 10,
    summary:
      "How to give feedback that lands as something the person can act on, not a verdict.",
    body: `Most feedback fails because it describes a feeling instead of a behavior. "You seemed disengaged" gives someone nothing to do. Name the specific behavior, the moment, and the effect: "In the release review you cut Priya off twice before she finished. She stopped offering ideas after that."

Separate the observation from the story you built around it. You saw the interruptions. You do not actually know why. Ask before you conclude: "what was going on for you there?" The answer often changes the feedback.

Then make one clear ask, framed as a behavior to repeat or change next time. End by checking it landed: "how does that sit with you?" Give it close to the event, in private, and give the encouraging feedback with the same specificity. People discount praise that sounds generic.`,
    tags: ["feedback", "behavior change", "candor", "manager", "coaching"],
    url: "/library/feedback-giving",
  },
  {
    id: "feedback-receiving",
    title: "Taking feedback without getting defensive",
    type: "Article",
    minutes: 6,
    summary:
      "What to do in the moment your body wants to argue, so you can actually use what you hear.",
    body: `The hard part of feedback is the half-second after you hear it, when your pulse rises and your brain starts drafting a defense. The skill is buying time before that draft becomes words.

Three moves help. First, name the reaction to yourself: "I am getting defensive." Naming it shrinks it. Second, ask a clarifying question instead of responding, like "can you give me an example?" That keeps you in receiving mode and gives you something concrete to work with. Third, separate the feedback from the delivery. It may have been clumsy. The underlying signal can still be true.

You do not have to agree on the spot. "Let me sit with that" is a complete and respectable answer. Come back within a day with what you took from it. People stop giving feedback to those who fight it, and the feedback you stop hearing is the feedback you most need.`,
    tags: ["feedback", "self-awareness", "growth mindset", "defensiveness"],
    url: "/library/feedback-receiving",
  },
  {
    id: "difficult-conversations",
    title: "Preparing for a hard conversation",
    type: "Conversation guide",
    minutes: 11,
    summary:
      "A pre-conversation worksheet that keeps a charged talk on track and humane.",
    body: `A hard conversation goes sideways when you walk in with a verdict and a script. Prepare a starting point instead, and hold it loosely.

Before the conversation, write down three things. The facts you are certain of, kept separate from your interpretation. The outcome you actually want, which is usually a changed working relationship rather than winning the point. And the other person's likely view, written generously, as if you had to argue their side.

Open by naming the topic and your intent plainly: "I want to talk about how the handoff went, because I want us to work better together." Then stop talking and ask for their read. Let silence do work. Most people fill it with the real issue if you let them.

Aim to leave with one shared next step and the relationship intact. You can be direct and kind in the same breath. The two are not in tension.`,
    tags: [
      "difficult conversations",
      "conflict",
      "preparation",
      "peer conflict",
    ],
    url: "/library/difficult-conversations",
  },
  {
    id: "return-from-leave",
    title: "Returning from extended leave",
    type: "Guide",
    minutes: 8,
    summary:
      "Re-entry without the pressure to act like you never left. For the returner and their manager.",
    body: `Coming back from parental, medical, or any extended leave is a transition, not a light switch. The work moved while you were out, your confidence may lag your competence for a few weeks, and that is normal.

Give yourself a ramp. In week one, read more than you ship. Ask a trusted teammate for the short version of what changed: what shipped, what got dropped, who is new, what the current priority is. Schedule a re-onboarding one-on-one with your manager and ask directly what success looks like for the next month, since it may have shifted.

If you manage someone returning, resist the urge to flood them on day one. Send a short, warm welcome, a single summary of what changed, and protect their first week from being booked wall to wall. Set expectations explicitly low for the first two weeks and watch them rebuild faster because of it.`,
    tags: ["return from leave", "parental leave", "re-onboarding", "transition"],
    url: "/library/return-from-leave",
  },
  {
    id: "career-conversations",
    title: "Growth conversations that go somewhere",
    type: "Conversation guide",
    minutes: 10,
    summary:
      "How to talk about someone's growth without defaulting to the next title.",
    body: `Career conversations stall when both people treat growth as a promotion queue. Promotion is one outcome of growth, not the definition of it. Start somewhere more useful: what does this person want to be good at, and what energizes them when they are doing it?

Ask three questions and listen for patterns. What work makes you lose track of time? What do people come to you for? Where do you want to be uncomfortable on purpose this year? The answers point at a direction, which is more durable than a destination.

Then translate direction into one concrete experiment for the next quarter. A stretch project, a skill to build in public, a relationship to form. Write it down and revisit it in a one-on-one a month later. Your job is not to have the answer. It is to keep the question open and to clear a path toward whatever they find.`,
    tags: ["career growth", "development planning", "growth", "manager"],
    url: "/library/career-conversations",
  },
  {
    id: "delegation",
    title: "Delegating without losing the plot",
    type: "Playbook",
    minutes: 9,
    summary:
      "How to hand off real work, set the altitude, and stop being the bottleneck.",
    body: `New managers and senior individual contributors share the same trap: they keep the work they are best at and delegate the scraps. The team learns nothing and you stay the bottleneck.

Delegate at the right altitude. For something low-stakes or someone experienced, hand over the outcome and stay out of the how. For something high-stakes or someone new to it, agree on the approach up front and set a check-in before the deadline, not after. The mistake is silence in between, which reads as either abandonment or a trap.

Be explicit about three things: what done looks like, the constraints that are non-negotiable, and the decisions they own versus the ones they should bring to you. Then let them do it differently than you would. If the outcome is right, the path was theirs to choose. Resist taking it back the moment it wobbles. Rescuing once teaches them to wait for rescue.`,
    tags: ["delegation", "manager", "trust", "scaling", "bottleneck"],
    url: "/library/delegation",
  },
  {
    id: "influence-without-authority",
    title: "Influencing when you are not in charge",
    type: "Guide",
    minutes: 11,
    summary:
      "Getting cross-team work done when no one reports to you and everyone is busy.",
    body: `Most real work at a streaming company crosses teams that do not report to each other. Influence is the skill that gets it done, and it is mostly built before you need it.

Start with their problem, not your project. Find out what the person you need is measured on and what is currently in their way, then frame your ask as something that helps with that. People move for their own reasons, not yours.

Make the ask small and specific. "Can your team own the captions spec by Friday" beats "can you help with the project." Give them a clean path: the context, the decision you need, and a default they can simply approve if they agree.

And invest in the relationship when you need nothing. The colleague who remembers you helped them last quarter says yes faster than the one who only hears from you when you want something.`,
    tags: [
      "influence",
      "cross-functional",
      "stakeholders",
      "collaboration",
      "without authority",
    ],
    url: "/library/influence-without-authority",
  },
  {
    id: "distributed-teams",
    title: "Leading across time zones",
    type: "Playbook",
    minutes: 10,
    summary:
      "Keeping a globally distributed team connected without booking everyone into 6am calls.",
    body: `Strand's teams span many time zones, which means the default of "let's hop on a call" quietly taxes whoever is furthest from the center of gravity. Good distributed leadership moves work off the clock and onto the record.

Default to writing. A decision written down once is readable by everyone, in their own hours, forever. Reserve synchronous time for the things that genuinely need it: trust-building, ambiguity, conflict. Rotate the pain of awkward meeting times so the same region is not always the one logging on at dawn.

Make context findable. When something is decided in a call, the decision is not real until it is written where the absent half of the team will see it. Over-communicate the why, since people in other time zones cannot tap you on the shoulder to ask. The test of a distributed team is simple: can someone who was asleep during the conversation still understand what was decided and why?`,
    tags: [
      "distributed teams",
      "remote",
      "time zones",
      "async",
      "global",
      "communication",
    ],
    url: "/library/distributed-teams",
  },
  {
    id: "inclusive-leadership",
    title: "Running meetings where everyone contributes",
    type: "Guide",
    minutes: 8,
    summary:
      "Practical moves so the quietest person in the room is heard, not just the loudest.",
    body: `Inclusion in a meeting is not a value statement on a wall. It is a set of small mechanics that decide whose ideas make it into the room.

Send the agenda and the key question ahead of time. People who think before they speak, and people for whom this is not their first language, contribute far more when they are not composing in real time. In the meeting, notice the airtime. If two people are running it, deliberately bring in a third: "Sam, you were close to this last month, what are we missing?"

Watch for the idea that gets ignored when one person says it and praised when another repeats it. Name it in the moment: "that is the point Priya made earlier." Close the loop after the meeting so the people who raised concerns can see what happened to them. A team learns fast whether speaking up is worth it, and it learns from what you do, not what you say.`,
    tags: [
      "inclusion",
      "belonging",
      "meetings",
      "psychological safety",
      "facilitation",
    ],
    url: "/library/inclusive-leadership",
  },
  {
    id: "exec-communication",
    title: "Presenting to executives",
    type: "Guide",
    minutes: 9,
    summary:
      "How to brief senior leaders who have five minutes and a hundred other things on their mind.",
    body: `Executives read for the decision, not the journey. The instinct to walk them through how you got there, in order, is the most common way to lose the room.

Lead with the answer. Open with the recommendation and what you need from them, in two sentences, before any context. "I am recommending we delay the launch two weeks. I need a yes or a redirect today." Then give the three reasons that matter, with the evidence one layer down for anyone who asks.

Bring the disconfirming view yourself. Naming the strongest argument against your recommendation builds more trust than pretending it does not exist. Know the one number that anchors your case and the one risk that keeps you up at night.

Rehearse the first ninety seconds until they are automatic, then hold the rest loosely. A good executive conversation turns into questions fast, and your job is to be useful in the questions, not to finish the deck.`,
    tags: [
      "executive communication",
      "presenting",
      "storytelling",
      "influence",
      "senior stakeholders",
    ],
    url: "/library/exec-communication",
  },
  {
    id: "managing-up",
    title: "Managing up without sucking up",
    type: "Article",
    minutes: 7,
    summary:
      "Making your manager relationship work for you, your team, and the work.",
    body: `Managing up is not flattery. It is taking responsibility for the relationship that most shapes your day, instead of waiting for your manager to get it right.

Learn how they take in information. Some want a written brief before a decision, some want to talk it through, some want only the headline and the ask. Match that, and your ideas get a fairer hearing. Tell them how you work best too, since they cannot read your mind and most will adapt if you are specific.

Bring problems early and bring them with a proposed path, even a rough one. "Here is the issue, here is what I am leaning toward, here is where I need you" is a gift compared to a problem dropped on the desk. Make their job easier where you can, disagree directly in private when you must, and never make them learn about a fire from someone else.`,
    tags: ["managing up", "manager relationship", "communication", "trust"],
    url: "/library/managing-up",
  },
  {
    id: "onboarding-new-hire",
    title: "Onboarding someone onto your team",
    type: "Playbook",
    minutes: 9,
    summary:
      "The first two weeks that decide whether a new hire thrives or quietly flounders.",
    body: `A new hire forms their lasting impression of the team in the first two weeks, usually before they have shipped anything. Design that window instead of leaving it to chance.

Before day one, have the basics ready: access, a clear first task, and a written guide to how the team actually works. On day one, the goal is belonging, not productivity. Introduce them to the people they will depend on and explain who does what. Assign an onboarding buddy who is not you, so they have a safe person for the questions they will not bring to their manager.

Give a real but small first task in week one, something that ships and matters a little. The first win builds confidence faster than any document. Meet more often than usual at the start and taper as they find their feet. At the end of week two, ask what was confusing. Their fresh eyes are the best audit of your team's onboarding you will ever get.`,
    tags: ["onboarding", "new hire", "manager", "first weeks", "belonging"],
    url: "/library/onboarding-new-hire",
  },
  {
    id: "navigating-change",
    title: "Leading a team through a reorg",
    type: "Guide",
    minutes: 10,
    summary:
      "How to hold a team steady through change you did not choose and cannot fully explain.",
    body: `When a reorg lands, your team watches you before they read the announcement. Your steadiness, or your panic, is contagious. You do not have to pretend it is good news. You do have to be a stable presence in the uncertainty.

Say what you know, say what you do not know, and say when you will know more. People can handle "I do not have an answer on roles yet, and I will the week of the 14th" far better than silence, which they fill with the worst story available. Name the emotion in the room so it is allowed to exist, then point at what is still in the team's control.

Hold the line between honesty and dumping your own anxiety on the team. Process your fear with your peers or your manager, not your reports. Keep the work concrete and near-term, since a clear task this week is steadying when the quarter is fog. Repeat the message more than feels necessary, because people under stress hear about a third of what you say.`,
    tags: ["change", "reorg", "uncertainty", "resilience", "manager"],
    url: "/library/navigating-change",
  },
  {
    id: "coaching-peers",
    title: "Coaching, not solving",
    type: "Guide",
    minutes: 8,
    summary:
      "Helping a colleague think instead of handing them your answer, even when yours is faster.",
    body: `When someone brings you a problem, the fast move is to solve it. The developmental move is to help them solve it, which is slower today and compounds for months. Coaching is the difference between giving a fish and building a fisher, and it is mostly about resisting your own competence.

Lead with questions before advice. "What have you tried?" "What is the real obstacle here?" "What would you do if I were not available?" Most people arrive closer to their own answer than they realize and just need a thinking partner to find it.

Hold silence after you ask. The pause feels long to you and productive to them. Offer your view only after they have done their own thinking, and offer it as one option rather than the verdict. Save direct advice for genuine emergencies and for things they could not reasonably know. Over a quarter, a team that gets coached makes more good decisions without you in the room, which is the entire point.`,
    tags: ["coaching", "mentoring", "peers", "questions", "development"],
    url: "/library/coaching-peers",
  },
  {
    id: "performance-conversations",
    title: "Addressing a performance problem early",
    type: "Conversation guide",
    minutes: 11,
    summary:
      "How to raise a performance concern while it is still fixable, before it becomes a formal process.",
    body: `The kindest version of a performance conversation happens early, while the gap is small and the person can still close it. Waiting until it is a documented problem is the cruel option dressed up as patience.

Be specific about the gap between what is expected and what you are seeing, with examples, not adjectives. "The last three briefs needed major rework on accuracy" tells someone what to fix. "Your work is sloppy" tells them only that you are unhappy. Then get curious before you get firm. There may be a cause you cannot see: unclear expectations, a personal situation, a skill they were never taught.

Agree on what good looks like, a realistic timeline, and the specific support you will provide. Write it down so memory does not drift. Follow up when you said you would. Most early performance conversations end in recovery if the person trusts that you want them to succeed and that you will be straight with them about where they stand.`,
    tags: [
      "performance",
      "underperformance",
      "manager",
      "expectations",
      "accountability",
    ],
    url: "/library/performance-conversations",
  },
  {
    id: "prioritization-saying-no",
    title: "Protecting focus and saying no",
    type: "Worksheet",
    minutes: 7,
    summary:
      "A way to decide what not to do, and how to decline without burning the relationship.",
    body: `Saying yes to everything is not generosity. It is a slow way to do everything badly and to teach people that your time is free. Protecting focus starts with admitting that prioritizing means some good things will not get done, on purpose.

Sort incoming work against one question: does this move the priority that matters most this quarter? If it does, it earns your focused time. If it does not, it goes to a someday list, gets handed off, or gets a clear no. Write the priority down where you can see it, because the urgent will always shout louder than the important.

When you decline, decline the task and not the person. "I cannot take this on without dropping X, which one matters more to you?" hands the trade-off back honestly and keeps the relationship intact. Offer an alternative when you can: a later date, a smaller version, someone better placed to help. A clear no today beats a quiet yes that becomes a missed deadline next month.`,
    tags: [
      "prioritization",
      "focus",
      "saying no",
      "time management",
      "boundaries",
    ],
    url: "/library/prioritization-saying-no",
  },
  {
    id: "psychological-safety",
    title: "Building psychological safety on a team",
    type: "Guide",
    minutes: 9,
    summary:
      "The behaviors that make it safe to admit a mistake, ask a question, or disagree.",
    body: `Psychological safety is not comfort or low standards. It is the shared belief that you can take an interpersonal risk, admit an error, ask an obvious question, push back on the boss, without being punished for it. Teams with it learn faster because problems surface while they are still small.

It is built by what the leader does after someone takes a risk. When a person admits a mistake, thank them for the early warning before you solve the problem, every time. When someone asks the question everyone was too proud to ask, treat it as a gift to the room. When someone disagrees with you in a meeting, get visibly curious instead of defensive.

Model fallibility yourself. A leader who says "I got that wrong, here is what I learned" gives everyone else permission to be human. Frame the work as a learning problem rather than a blame hunt, especially when something breaks. People do not need to feel cozy. They need to know that honesty is safe and that the truth, even unwelcome, is wanted.`,
    tags: [
      "psychological safety",
      "trust",
      "team culture",
      "blameless",
      "candor",
    ],
    url: "/library/psychological-safety",
  },
];

/** Fast id lookup. */
export const LIBRARY_BY_ID: Record<string, LibraryItem> = Object.fromEntries(
  LIBRARY.map((item) => [item.id, item]),
);

/** The text that gets embedded for each item. */
export function embeddingText(item: LibraryItem): string {
  return `${item.title}\n${item.summary}\nTopics: ${item.tags.join(", ")}\n${item.body}`;
}

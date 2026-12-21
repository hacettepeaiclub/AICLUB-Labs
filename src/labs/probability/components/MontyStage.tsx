import { useCallback, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks";
import { Figure, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLanguage } from "@/i18n";
import { useLabCopy } from "@/i18n/labs";
import { cn } from "@/lib/cn";
import { createRng } from "@/lib/random";
import {
  DOORS,
  EMPTY_TALLY,
  THEORETICAL,
  add,
  rateOf,
  resolve,
  simulate,
  type Door,
  type Round,
  type Strategy,
  type Tally,
} from "../engine/montyHall";
import { percent as formatPercent } from "../view";
import { Coach, Explain } from "./Framing";
import { MontyDoor } from "./MontyDoor";
import { Prediction } from "./Prediction";

const BATCH = 1000;

type Phase = "picking" | "opened" | "done";

/**
 * Section 1 — three doors, played by hand and then a thousand times.
 *
 * The hand-played rounds come first because the argument is not persuasive
 * until you have felt the host's constraint from the inside: you pick, a goat
 * appears, and the decision is now yours with information you did not have a
 * moment ago. The batch afterwards is what settles it, and it is kept visually
 * apart from the exact answer — a simulation illustrates a theorem, it does
 * not establish one.
 *
 * Every round comes from `playRound`, which enforces the host's rules. Nothing
 * in this component decides where the car is or which door opens.
 */
export function MontyStage() {
  const reduced = useReducedMotion() ?? false;
  const { language } = useLanguage();
  const percent = (value: number) => formatPercent(value, language);
  const copy = useLabCopy("probability");
  const m = copy.monty;

  const rngRef = useRef(createRng(20260910));
  const [round, setRound] = useState<Round | null>(null);
  const [phase, setPhase] = useState<Phase>("picking");
  const [outcome, setOutcome] = useState<{ strategy: Strategy; won: boolean } | null>(null);
  const [played, setPlayed] = useState<Tally>(EMPTY_TALLY);
  const [batch, setBatch] = useState<Tally | null>(null);
  const [guess, setGuess] = useState<"stay" | "switch" | "same" | null>(null);

  const pick = useCallback(
    (door: Door) => {
      if (phase !== "picking") return;
      // The round is drawn now: the car placement and the host's reveal are
      // decided by the engine from this pick, not by anything on screen.
      const rng = rngRef.current;
      const car = Math.floor(rng() * 3) as Door;
      // `resolve` owns the host's rules. This component draws a car and hands
      // over the pick; it does not decide which door opens.
      setRound(resolve(car, door, rng()));
      setPhase("opened");
      setOutcome(null);
    },
    [phase],
  );

  const decide = (strategy: Strategy) => {
    if (!round || phase !== "opened") return;
    const won = strategy === "stay" ? round.stayWins : round.switchWins;
    setOutcome({ strategy, won });
    setPlayed((tally) => add(tally, round));
    setPhase("done");
  };

  const again = () => {
    setRound(null);
    setOutcome(null);
    setPhase("picking");
  };

  const runBatch = () => setBatch(simulate(97531, BATCH));

  const stayRate = batch ? rateOf(batch.stayWins, batch.rounds) : null;
  const switchRate = batch ? rateOf(batch.switchWins, batch.rounds) : null;

  const doorState = (door: Door): "closed" | "picked" | "opened" | "revealed" => {
    if (!round) return "closed";
    if (round.opened === door) return "opened";
    if (phase === "done" && round.car === door) return "revealed";
    if (round.picked === door) return "picked";
    return "closed";
  };

  // The coach's numbers are the engine's, not a second opinion about them:
  // both of these are the same constants the table prints.
  const coach = [
    { q: m.coach.notHalf.q, a: m.coach.notHalf.a },
    {
      q: m.coach.whySwitch.q,
      a: m.coach.whySwitch.a(percent(THEORETICAL.stay), percent(THEORETICAL.switch)),
    },
    { q: m.coach.hostKnows.q, a: m.coach.hostKnows.a },
  ];

  return (
    <>
      <Stage
        width="full"
        caption={m.caption}
        announcement={
          phase === "opened" && round
            ? m.announceOpened(round.opened + 1)
            : outcome
              ? m.announceResult(outcome.won ? m.won : m.lost)
              : ""
        }
        viewport={
          <div className="space-y-3">
            {/* A group, not an image: the doors are the buttons you play with,
                and an `img` role hides everything inside it from a screen
                reader, buttons included. */}
            <div
              role="group"
              aria-label={round ? m.doorsLabel(round.picked + 1, round.opened + 1) : m.doorsIdle}
              className="rounded-lg border border-line/20 bg-ink-900 p-4"
            >
              <div className="grid grid-cols-3 gap-3">
                {DOORS.map((door) => {
                  const state = doorState(door);
                  const open = state === "opened" || state === "revealed";
                  return (
                    <button
                      key={door}
                      type="button"
                      disabled={phase !== "picking"}
                      onClick={() => pick(door)}
                      aria-label={m.doorLabel(door + 1, m.doorState[state])}
                      className={cn(
                        "relative flex aspect-[3/4] min-h-11 flex-col items-center justify-start rounded",
                        "border-2 transition-colors duration-fast",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        "focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950",
                        open
                          ? "border-line/15 bg-ink-800"
                          : state === "picked"
                            ? "border-accent bg-accent/10"
                            : state === "closed" && "border-line/20 bg-ink-900",
                        phase === "picking" && "hover:border-accent/50",
                        phase !== "picking" && "cursor-default",
                      )}
                    >
                      {/* The drawn door, underneath everything the visitor
                          reads. It is `aria-hidden` and takes no pointer
                          events, so the button is still the whole target and
                          the number and the pick marker still carry
                          the state on their own — exactly as they did before
                          there was any artwork. */}
                      <MontyDoor
                        state={state}
                        prize={state === "revealed" ? "car" : state === "opened" ? "goat" : null}
                      />
                      {/* The number is the identity, and the only text on the
                        door. What is behind it is never written down: before
                        the reveal because that would give the game away, and
                        after it because the artwork says it better. The state
                        still reaches a screen reader through the button's own
                        `aria-label`, which changes only when the host acts. */}
                      <span
                        aria-hidden
                        className="relative mt-2.5 font-mono text-body-lg text-fg drop-shadow-[0_1px_2px_rgb(0_0_0_/_0.9)]"
                      >
                        {door + 1}
                      </span>
                      {state === "picked" && (
                        <span
                          aria-hidden
                          className="absolute inset-x-2 top-1 z-10 h-0.5 rounded-pill bg-accent"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* The batch, kept apart from the exact answer. */}
            <div className="rounded-lg border border-line/20 bg-ink-900 p-4">
              <p className="text-overline uppercase text-fg-faint">{m.batchTitle}</p>
              {batch === null ? (
                <p className="mt-2 text-body-sm text-fg-muted">{m.batchIdle(BATCH)}</p>
              ) : (
                <table className="mt-3 w-full border-collapse text-body-sm">
                  <caption className="sr-only">{m.batchCaption(batch.rounds)}</caption>
                  <thead>
                    <tr className="text-overline uppercase text-fg-faint">
                      <th scope="col" className="py-1.5 text-left font-normal">
                        {m.strategyHeader}
                      </th>
                      <th scope="col" className="py-1.5 text-right font-normal">
                        {m.simulatedHeader(batch.rounds)}
                      </th>
                      <th scope="col" className="py-1.5 text-right font-normal">
                        {m.exactHeader}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(
                      [
                        ["stay", stayRate, THEORETICAL.stay, batch.stayWins],
                        ["switch", switchRate, THEORETICAL.switch, batch.switchWins],
                      ] as const
                    ).map(([strategy, observed, exact, wins]) => (
                      <tr key={strategy} className="border-t border-line/10">
                        <td className="py-2 text-fg">{m.strategy[strategy]}</td>
                        <td className="py-2 text-right font-mono tabular-nums text-fg">
                          {percent(observed ?? 0)}
                          <span className="ml-2 text-caption text-fg-faint">
                            {m.wins(wins, batch.rounds)}
                          </span>
                        </td>
                        <td className="py-2 text-right font-mono tabular-nums text-fg-muted">
                          {percent(exact)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        }
        readout={
          <div className="relative rounded-lg border border-line/20 bg-ink-900 p-4">
            {/* The host himself, beside the line he is saying.

                He stands here rather than among the doors on purpose: the
                readout is already his voice, and a figure next to the doors
                would cover the thing the visitor is trying to click. He is
                `aria-hidden` and takes no pointer events, so he cannot reach a
                door target even in principle. The gesture is one short fade and
                a few pixels of rise when he has something to say — he is
                presenting a reveal, not performing. */}
            <img
              src="/labs/probability/monty/host.webp"
              alt=""
              aria-hidden
              draggable={false}
              className={cn(
                "pointer-events-none absolute bottom-0 right-2 hidden h-28 select-none object-contain",
                "object-bottom sm:block",
                reduced ? undefined : "transition-[opacity,transform] duration-slow ease-out",
                phase === "picking" ? "translate-y-1 opacity-0" : "translate-y-0 opacity-90",
              )}
            />
            {/* The host, speaking. The rule that makes this puzzle work — that
                the door opened was never going to be the car — is far easier
                to believe from the person bound by it than from a caption
                further down the page. */}
            <p className="text-body-sm text-fg">
              {phase === "picking"
                ? m.hostPick
                : phase === "opened" && round
                  ? m.hostReveal(round.opened + 1)
                  : outcome
                    ? outcome.won
                      ? m.hostWon
                      : m.hostLost
                    : ""}
            </p>
            <p className="mt-1 text-body-sm text-fg-muted">
              {phase === "opened" && round
                ? m.hostDecide(round.other + 1)
                : outcome
                  ? m.resultLine(m.strategy[outcome.strategy], outcome.won ? m.won : m.lost)
                  : m.promptPick}
            </p>
            {/* Only once a round has been finished: an explanation read before
                the surprise is just prose. */}
            {played.rounds > 0 && (
              <Explain
                what={m.explainWhat}
                why={m.explainWhy}
                maths={m.explainMaths(percent(THEORETICAL.stay), percent(THEORETICAL.switch))}
                copy={copy.explain}
              />
            )}
          </div>
        }
        primary={
          <div className="space-y-4">
            {/* The strategy question used to be the first thing on the stage,
              asked before the visitor had seen a door open. That is a
              statistics exercise; playing a round first makes it a question
              about something that just happened to them. */}
            {played.rounds > 0 && (
              <Prediction
                question={m.predictQuestion}
                options={[
                  { value: "stay" as const, label: m.predict.stay },
                  { value: "switch" as const, label: m.predict.switch },
                  { value: "same" as const, label: m.predict.same },
                ]}
                chosen={guess}
                onChoose={setGuess}
                answer={m.predictAnswer(percent(THEORETICAL.switch))}
                matched={guess === null ? undefined : guess === "switch"}
                copy={copy.prediction}
              />
            )}

            {phase === "opened" && (
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => decide("stay")} className="min-h-11">
                  {m.strategy.stay}
                </Button>
                <Button variant="secondary" onClick={() => decide("switch")} className="min-h-11">
                  {m.strategy.switch}
                </Button>
              </div>
            )}
            {phase === "done" && (
              <Button
                variant="secondary"
                onClick={again}
                className="min-h-11 w-full justify-center"
              >
                {m.again}
              </Button>
            )}

            {/* "Now test it at scale", not "click this before playing". Before
                the first round this was the only control in the rail and so the
                most prominent thing on the stage — a thousand simulated rounds
                offered to somebody who had not yet opened a door. It arrives
                once there is something to test. */}
            {played.rounds > 0 && (
              <div className="space-y-2">
                {batch === null && <p className="text-caption text-fg-muted">{m.batchInvite}</p>}
                <Button
                  variant="ghost"
                  onClick={runBatch}
                  className="min-h-11 w-full justify-center"
                >
                  {m.runBatch(BATCH)}
                </Button>
              </div>
            )}
          </div>
        }
        figures={
          <>
            <Figure label={m.playedLabel} value={String(played.rounds)} />
            <Figure
              label={m.yourStayLabel}
              value={
                played.rounds === 0 ? "—" : percent(rateOf(played.stayWins, played.rounds) ?? 0)
              }
              hint={m.handHint}
            />
            <Figure
              label={m.yourSwitchLabel}
              value={
                played.rounds === 0 ? "—" : percent(rateOf(played.switchWins, played.rounds) ?? 0)
              }
              tone="accent"
              hint={m.handHint}
            />
          </>
        }
      />
      <Coach label={m.coachLabel} questions={coach} />
    </>
  );
}

/**
 * Głuchy Telefon – the pure rules: who works on which chain at every step, what they are handed,
 * timeouts and placeholders, and the favourite-entry votes. No DOM; driven by TelephoneGame.
 */
import { DOODLE_COLORS, DOODLE_SPACE, DOODLE_WIDTHS, MAX_DOODLE_POINTS, TEL_MAX_BOTS, TEL_TIME_DEFAULT, telBotSeats, telTimerMs, type Stroke } from '../../../../shared/protocol';
import type { Rng } from '../rng';
import { pickQuestions, shuffle } from '../quiz/logic';

export interface TelSentence {
  id: string;
  text: string;
}

/** The timers at the default setting (the VIP can make them longer or shorter in the lobby). */
export const TEL_WRITE_MS = telTimerMs('write');
export const TEL_DRAW_MS = telTimerMs('draw');
export const TEL_DESCRIBE_MS = telTimerMs('describe');
export const TEL_VOTE_MS = telTimerMs('vote');
/** Longest sentence or guess. */
export const TEL_MAX_TEXT = 60;
/** Points per vote for your entry. */
export const TEL_VOTE_POINTS = 100;
/** At most this many steps per chain (the first sentence included). */
export const TEL_FULL_STEPS = 8;
export const TEL_SHORT_STEPS = 4;
/** Most points kept from one drawing (the phone's pad stops there too), so a `pic` view stays small. */
export const TEL_MAX_POINTS = MAX_DOODLE_POINTS;
export const TEL_MAX_STROKES = 600;

/** What a timed-out guess and a removed player's entries say. */
export const NO_IDEA = '(no idea)';
export const LEFT_GAME = '(left the game)';
/** What you draw when the sentence you were handed is empty. */
export const DRAW_ANYTHING = 'Draw anything!';

export type StepKind = 'write' | 'draw' | 'describe';

export function howTo(short: boolean): string[] {
  return [
    'Write a silly sentence – pass it on',
    'Draw what you get, describe what you see',
    short ? 'Up to 4 steps · vote for the best' : 'Watch it go wrong · vote for the best',
  ];
}

/** Steps per chain: everyone touches every chain once, capped so the game stays short. */
export function stepCount(players: number, short = false): number {
  return Math.max(0, Math.min(players, short ? TEL_SHORT_STEPS : TEL_FULL_STEPS));
}

/** Step 0 is the sentence, then drawing and describing take turns. */
export function stepKind(step: number): StepKind {
  return step === 0 ? 'write' : step % 2 === 1 ? 'draw' : 'describe';
}

export function stepMs(step: number): number {
  return stepMsAt(step, TEL_TIME_DEFAULT);
}

/** How long a step runs with the lobby's timer setting (`telTime`, % of the original times). */
export function stepMsAt(step: number, telTime: number): number {
  return telTimerMs(stepKind(step), telTime);
}

/**
 * How far along the table every chain sits at each step: `offsets[s]` seats on from where it started.
 * Step 0 is always 0 (you start your own chain); the others are distinct, so nobody gets the same
 * chain twice and everyone has exactly one chain at every step. Without `offsets`, a chain simply
 * moves one seat on per step.
 */
export type Offsets = readonly number[];

/** The seat that works on chain `chain` at step `step`. */
export function seatFor(chain: number, step: number, seats: number, offsets?: Offsets): number {
  return (chain + (offsets?.[step] ?? step)) % seats;
}

/** The chain seat `seat` works on at step `step`. */
export function chainFor(seat: number, step: number, seats: number, offsets?: Offsets): number {
  const off = offsets?.[step] ?? step;
  return (((seat - off) % seats) + seats) % seats;
}

/** How many seats on every chain jumps when step `step` starts (from step - 1). */
export function jumpAt(step: number, seats: number, offsets?: Offsets): number {
  if (step <= 0 || seats <= 0) return 0;
  const a = offsets?.[step] ?? step;
  const b = offsets?.[step - 1] ?? step - 1;
  return (((a - b) % seats) + seats) % seats;
}

/**
 * A random handoff order: the pages jump a different number of seats each step, so you don't
 * always get them from (and pass them to) the same neighbour. Tries to avoid the same jump twice
 * in a row (impossible with three players, where there are only two other seats to reach).
 */
export function handoffs(seats: number, short = false, rng: Rng = Math.random): number[] {
  const steps = stepCount(seats, short);
  if (steps <= 0) return [];
  const others = Array.from({ length: seats - 1 }, (_, i) => i + 1);
  const repeats = (o: number[]) => {
    let r = 0;
    for (let s = 2; s < o.length; s++) if (jumpAt(s, seats, o) === jumpAt(s - 1, seats, o)) r++;
    return r;
  };
  let best: number[] = [];
  let bestRepeats = Infinity;
  for (let tries = 0; tries < 40 && bestRepeats > 0; tries++) {
    const o = [0, ...shuffle(others, rng).slice(0, steps - 1)];
    const r = repeats(o);
    if (r < bestRepeats) [best, bestRepeats] = [o, r];
  }
  return best;
}

/** Clean up a typed sentence or guess. Returns '' if nothing usable is left. */
export function sanitizeText(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/\s+/g, ' ')
    .replace(/[\u0000-\u001f<>]/g, '')
    .trim()
    .slice(0, TEL_MAX_TEXT)
    .trim();
}

/**
 * Check a drawing from a phone and normalise it: coordinates rounded into the canvas, and anything
 * past TEL_MAX_POINTS / TEL_MAX_STROKES cut off (so a `pic` view stays well under the relay limit).
 * Returns null if it is malformed. An empty drawing is fine.
 */
export function cleanStrokes(raw: unknown): Stroke[] | null {
  if (!Array.isArray(raw)) return null;
  const out: Stroke[] = [];
  let points = 0;
  for (const s of raw) {
    if (!Array.isArray(s) || s.length < 4 || s.length % 2 !== 0) return null;
    const [c, w] = s;
    if (!Number.isInteger(c) || c < 0 || c >= DOODLE_COLORS.length) return null;
    if (!Number.isInteger(w) || w < 0 || w >= DOODLE_WIDTHS.length) return null;
    for (let i = 2; i < s.length; i++) if (typeof s[i] !== 'number' || !Number.isFinite(s[i])) return null;
    if (out.length >= TEL_MAX_STROKES || points >= TEL_MAX_POINTS) continue;
    const room = TEL_MAX_POINTS - points;
    const n = Math.min((s.length - 2) / 2, room);
    const stroke: Stroke = [c, w];
    for (let i = 2; i < 2 + n * 2; i++) stroke.push(Math.max(0, Math.min(DOODLE_SPACE, Math.round(s[i]))));
    points += n;
    out.push(stroke);
  }
  return out;
}

export interface Entry {
  /** Who made it (a player id). */
  by: string;
  kind: StepKind;
  /** The sentence or guess (write / describe). */
  text?: string;
  /** The drawing (draw). */
  strokes?: Stroke[];
  /** Picked by "🎲 Pick for me" (or for you, when time ran out on the first step). */
  auto?: boolean;
  /** A placeholder: time ran out, or the player left the game. Can't be voted for. */
  empty?: 'timeout' | 'left';
}

/** What a player is handed at the current step. */
export interface Task {
  chain: number;
  step: number;
  kind: StepKind;
  /** draw: the sentence to draw ('' if it was empty: draw anything). */
  prompt?: string;
  /** describe: the drawing to describe (maybe blank). */
  pic?: Stroke[];
}

export interface ChainVotes {
  /** Votes per entry. */
  counts: number[];
  /** Points per author for this chain. */
  points: Record<string, number>;
  /** Who voted for each entry. */
  voters: string[][];
}

/**
 * One game of Głuchy Telefon. `seats` is the seating (chain c belongs to seats[c]) and `offsets`
 * says where every chain goes at each step (see `handoffs`); removed players keep their seat, and
 * their steps are filled with placeholders.
 */
export class Telephone {
  readonly steps: number;
  /** chains[c][s]: the entry made at step s of chain c (filled in as the steps go). */
  readonly chains: Entry[][];
  /** The step everyone is working on now (== steps once all are done). */
  step = 0;
  readonly left = new Set<string>();
  /** votes[c]: voter → entry index. */
  readonly votes: Map<string, number>[];

  /** Seats played by an AI bot: they write, draw and guess, but don't vote. */
  readonly bots: ReadonlySet<string>;
  /** offsets[s]: how many seats on from its owner every chain is at step s. */
  readonly offsets: Offsets;

  constructor(
    readonly seats: readonly string[],
    short = false,
    bots: Iterable<string> = [],
    offsets?: Offsets,
  ) {
    this.bots = new Set(bots);
    this.steps = stepCount(seats.length, short);
    this.offsets = validOffsets(offsets, seats.length, this.steps) ? [...offsets] : Array.from({ length: this.steps }, (_, s) => s);
    this.chains = seats.map(() => []);
    this.votes = seats.map(() => new Map());
    this.fillLeft();
  }

  get n() {
    return this.seats.length;
  }

  get done() {
    return this.step >= this.steps;
  }

  get kind(): StepKind {
    return stepKind(this.step);
  }

  /** Players still in the game, in seat order. */
  get active(): string[] {
    return this.seats.filter((id) => !this.left.has(id));
  }

  private seatOf(id: string) {
    return this.seats.indexOf(id);
  }

  /** The chain `id` works on at the current step, or -1. */
  chainOf(id: string): number {
    const seat = this.seatOf(id);
    if (seat < 0 || this.done) return -1;
    return chainFor(seat, this.step, this.n, this.offsets);
  }

  /** How many seats on the pages jumped when the current step started (0 on the first step). */
  get jump(): number {
    return this.done ? 0 : jumpAt(this.step, this.n, this.offsets);
  }

  /** Who handed `id` the page they work on now (null on the first step, or if `id` isn't playing). */
  from(id: string): string | null {
    const chain = this.chainOf(id);
    if (chain < 0 || this.step === 0) return null;
    return this.seats[seatFor(chain, this.step - 1, this.n, this.offsets)] ?? null;
  }

  /** The entry handed on to step `step` of `chain` (the one before it). */
  private previous(chain: number, step: number): Entry | undefined {
    return step > 0 ? this.chains[chain][step - 1] : undefined;
  }

  /** What `id` has to do now, or null (not playing, removed, or the steps are over). */
  task(id: string): Task | null {
    const chain = this.chainOf(id);
    if (chain < 0 || this.left.has(id)) return null;
    const kind = this.kind;
    const prev = this.previous(chain, this.step);
    const t: Task = { chain, step: this.step, kind };
    if (kind === 'draw') t.prompt = prev && !prev.empty ? (prev.text ?? '') : '';
    if (kind === 'describe') t.pic = prev?.strokes ?? [];
    return t;
  }

  /** The entry `id` made at the current step, if any. */
  current(id: string): Entry | undefined {
    const chain = this.chainOf(id);
    return chain < 0 ? undefined : this.chains[chain][this.step];
  }

  has(id: string): boolean {
    return !!this.current(id);
  }

  /** Players who still have to hand something in at this step. */
  pending(): string[] {
    if (this.done) return [];
    return this.active.filter((id) => !this.has(id));
  }

  /**
   * Hand in `id`'s entry for the current step: a text (write / describe) or a drawing (draw).
   * Returns false if it doesn't fit (wrong kind, already in, removed, nothing usable).
   */
  submit(id: string, a: { text?: unknown; strokes?: unknown; auto?: string }): boolean {
    const t = this.task(id);
    if (!t || this.has(id)) return false;
    let e: Entry;
    if (t.kind === 'draw') {
      const strokes = cleanStrokes(a.strokes);
      if (!strokes) return false;
      e = { by: id, kind: 'draw', strokes };
    } else {
      const auto = t.kind === 'write' && a.auto ? sanitizeText(a.auto) : '';
      const text = auto || sanitizeText(a.text);
      if (!text) return false;
      e = { by: id, kind: t.kind, text, ...(auto ? { auto: true } : {}) };
    }
    this.chains[t.chain][this.step] = e;
    return true;
  }

  /**
   * Time is up: fill in everyone who hasn't handed anything in (a picked sentence on the first step,
   * otherwise an empty drawing or "(no idea)") and move on to the next step.
   */
  endStep(pickSentence: () => string = () => ''): void {
    if (this.done) return;
    for (const id of this.pending()) {
      const chain = this.chainOf(id);
      const kind = this.kind;
      const sentence = kind === 'write' ? sanitizeText(pickSentence()) : '';
      this.chains[chain][this.step] =
        kind === 'draw'
          ? { by: id, kind, strokes: [], empty: 'timeout' }
          : sentence
            ? { by: id, kind, text: sentence, auto: true }
            : { by: id, kind, text: NO_IDEA, empty: 'timeout' };
    }
    this.step++;
    this.fillLeft();
  }

  /** Removed players' steps are filled with a placeholder straight away. */
  private fillLeft() {
    if (this.done) return;
    for (const id of this.left) {
      const chain = this.chainOf(id);
      if (chain < 0 || this.chains[chain][this.step]) continue;
      const kind = this.kind;
      this.chains[chain][this.step] = kind === 'draw' ? { by: id, kind, strokes: [], empty: 'left' } : { by: id, kind, text: LEFT_GAME, empty: 'left' };
    }
  }

  /** A player was removed: skip their steps from now on (an entry they already handed in stays). */
  remove(id: string): void {
    if (this.seatOf(id) < 0) return;
    this.left.add(id);
    this.fillLeft();
  }

  // ---- votes --------------------------------------------------------------------------

  /** Which entries of `chain` `voter` may pick: not their own, not placeholders. */
  canPick(chain: number, voter: string): boolean[] {
    return (this.chains[chain] ?? []).map((e) => e.by !== voter && !e.empty);
  }

  /** `voter` can vote on `chain` at all. */
  canVote(chain: number, voter: string): boolean {
    return !this.left.has(voter) && !this.bots.has(voter) && this.seatOf(voter) >= 0 && this.canPick(chain, voter).some(Boolean);
  }

  /** Players who still have to vote on `chain`. */
  pendingVoters(chain: number): string[] {
    return this.active.filter((id) => this.canVote(chain, id) && !this.votes[chain].has(id));
  }

  vote(chain: number, voter: string, i: unknown): boolean {
    if (!this.canVote(chain, voter) || this.votes[chain].has(voter)) return false;
    if (typeof i !== 'number' || !Number.isInteger(i) || !this.canPick(chain, voter)[i]) return false;
    this.votes[chain].set(voter, i);
    return true;
  }

  /** The votes on one chain. Votes for removed players' entries count, but earn nothing. */
  tally(chain: number): ChainVotes {
    const entries = this.chains[chain] ?? [];
    const counts = entries.map(() => 0);
    const voters: string[][] = entries.map(() => []);
    const points: Record<string, number> = {};
    for (const [voter, i] of this.votes[chain] ?? []) {
      counts[i]++;
      voters[i].push(voter);
      const by = entries[i].by;
      if (!this.left.has(by)) points[by] = (points[by] ?? 0) + TEL_VOTE_POINTS;
    }
    return { counts, points, voters };
  }

  /** Scores so far (the votes on the chains up to `upTo`, all of them by default) for everyone still playing. */
  scores(upTo = this.n - 1): Record<string, number> {
    const out: Record<string, number> = {};
    for (const id of this.active) out[id] = 0;
    for (let c = 0; c <= upTo && c < this.n; c++) {
      for (const [id, pts] of Object.entries(this.tally(c).points)) if (id in out) out[id] += pts;
    }
    return out;
  }
}

/** `offsets` fits `steps` steps of `seats` seats: starts at 0, all distinct, all in range. */
function validOffsets(offsets: Offsets | undefined, seats: number, steps: number): offsets is Offsets {
  if (!offsets || offsets.length !== steps || (steps > 0 && offsets[0] !== 0)) return false;
  if (!offsets.every((o) => Number.isInteger(o) && o >= 0 && o < seats)) return false;
  return new Set(offsets).size === steps;
}

/** A random seating, so the chains pass in a fresh order each game. Bots sit at random places among the players. */
export function seating(ids: readonly string[], rng: Rng = Math.random, bots: readonly string[] = []): string[] {
  return shuffle([...ids, ...bots], rng);
}

export { TEL_MAX_BOTS };
/** What the bots are called, in order. */
export const BOT_NAMES = ['Zenek 🤖', 'Halinka 🤖', 'Mietek 🤖', 'Grażynka 🤖'] as const;

/** The seat ids of `n` AI bots (never a phone's id: those have no colon). */
export function botIds(n: number): string[] {
  const k = Math.max(0, Math.min(TEL_MAX_BOTS, Math.floor(Number(n) || 0)));
  return Array.from({ length: k }, (_, i) => `bot:${i + 1}`);
}

/** How many bots join `humans` players when the VIP asked for `wanted`: never more seats than MAX_PLAYERS. */
export function botsFor(humans: number, wanted: number): number {
  return telBotSeats(humans, wanted);
}

export function isBot(id: string | undefined): boolean {
  return !!id && id.startsWith('bot:');
}

/** A bot's name on the TV and phones. */
export function botName(id: string): string {
  const i = Number(id.slice(4)) - 1;
  return BOT_NAMES[i] ?? `Bot ${i + 1} 🤖`;
}

/** Pick `n` starting sentences not used lately. Mutates `used`. */
export function pickSentences(pool: readonly TelSentence[], used: Set<string>, n: number, rng: Rng = Math.random): string[] {
  return pickQuestions(pool, used, Math.min(n, pool.length), rng).map((s) => s.text);
}

/** How long the TV shows an entry of a chain before moving on. */
export function revealMs(e: Entry | undefined, first = false): number {
  if (!e) return 0;
  if (e.empty) return 2600;
  if (e.kind === 'draw') return e.strokes?.length ? 6500 : 3200;
  return first ? 4200 : 4800;
}

export { shuffle };

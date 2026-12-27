/**
 * Shared, typed message protocol used by the TV host, the phones and the Worker.
 *
 * Topology:  phone  <->  RoomDO (relay)  <->  host (TV, authoritative)
 *
 * The Durable Object never interprets game messages. It only:
 *  - tells the host when phones connect / disconnect,
 *  - wraps phone messages with the sender's playerId and forwards them to the host,
 *  - delivers host messages to one, several or all phones.
 *
 * All messages are JSON objects with a short `t` (type) discriminator to keep payloads small.
 */
import type { CosmeticId } from './cosmetics';

export type { CosmeticId } from './cosmetics';

// ---------------------------------------------------------------------------
// Room codes & identifiers
// ---------------------------------------------------------------------------

/** Room code alphabet: no I, O or Q (too easily confused with 1, 0 and O). */
export const CODE_ALPHABET = 'ABCDEFGHJKLMNPRSTUVWXYZ';
export const CODE_LENGTH = 4;
export const CODE_RE = /^[ABCDEFGHJKLMNPRSTUVWXYZ]{4}$/;
export const PLAYER_ID_RE = /^[A-Za-z0-9_-]{8,40}$/;

/** Most players a TV room holds. */
export const MAX_PLAYERS = 12;
/** Default cap for games that don't declare maxPlayers, and for phone-only (no-TV) rooms. */
export const DEFAULT_MAX_PLAYERS = 8;
export const MAX_NAME_LENGTH = 12;
/** How long the host keeps a disconnected player's slot (ms). */
export const RECONNECT_GRACE_MS = 60_000;
/** Rooms with no traffic for this long are destroyed. */
export const ROOM_IDLE_MS = 30 * 60_000;
/** Phones and host send "ping"; the Durable Object auto-replies "pong" without waking up. */
export const PING = 'ping';
export const PONG = 'pong';

export function normalizeCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z]/g, '').slice(0, CODE_LENGTH);
}

export function sanitizeName(raw: string): string {
  return raw.replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME_LENGTH);
}

// ---------------------------------------------------------------------------
// Player colours (named after Polish food, of course)
// ---------------------------------------------------------------------------

/**
 * Player colours: at least MAX_PLAYERS + 1 of them, and every pair clearly apart (CIEDE2000 ≥ 18,
 * checked in test/colors.test.ts), because a colour is how players find themselves on the TV.
 */
export const PLAYER_COLORS = [
  { id: 'beetroot', name: 'Beetroot', hex: '#ff3d6e' },
  { id: 'paprika', name: 'Paprika', hex: '#ff8a2a' },
  { id: 'caramel', name: 'Krówka', hex: '#a06a48' },
  { id: 'yolk', name: 'Egg Yolk', hex: '#ffd23f' },
  { id: 'pickle', name: 'Pickle', hex: '#a3e048' },
  { id: 'chive', name: 'Chive', hex: '#2a9a3a' },
  { id: 'dill', name: 'Dill', hex: '#2fd6a8' },
  { id: 'mint', name: 'Mint', hex: '#38e8f5' },
  { id: 'blueberry', name: 'Blueberry', hex: '#4f9dff' },
  { id: 'plum', name: 'Plum', hex: '#b27bff' },
  { id: 'raspberry', name: 'Raspberry', hex: '#ff7ad1' },
  { id: 'poppy', name: 'Poppy Seed', hex: '#9e9e9e' },
  { id: 'sourcream', name: 'Sour Cream', hex: '#fff4dc' },
] as const;

export type ColorId = (typeof PLAYER_COLORS)[number]['id'];

export function colorHex(id: ColorId | string): string {
  return PLAYER_COLORS.find((c) => c.id === id)?.hex ?? '#ffffff';
}
export function colorName(id: ColorId | string): string {
  return PLAYER_COLORS.find((c) => c.id === id)?.name ?? id;
}
export function isColorId(x: unknown): x is ColorId {
  return typeof x === 'string' && PLAYER_COLORS.some((c) => c.id === x);
}

/** Answer colours for the quiz – shared so phone buttons exactly match the TV. */
export const ANSWER_STYLES = [
  { hex: '#e8335a', shape: 'triangle', label: 'Beetroot' },
  { hex: '#3d7eff', shape: 'diamond', label: 'Blueberry' },
  { hex: '#f2b705', shape: 'circle', label: 'Egg Yolk' },
  { hex: '#4caf50', shape: 'square', label: 'Pickle' },
] as const;

// ---------------------------------------------------------------------------
// Games
// ---------------------------------------------------------------------------

/** Wesele's challenges. */
export type WeseleChallenge = 'twirl' | 'pair' | 'gorzko' | 'pour' | 'kaczuchy' | 'train';

export type GameId =
  | 'trails'
  | 'quiz'
  | 'ballpark'
  | 'kitchen'
  | 'toty'
  | 'bazgroly'
  | 'rally'
  | 'pedal'
  | 'fork'
  | 'parade'
  | 'tanks'
  | 'mushroom'
  | 'pushy'
  | 'gallery'
  | 'cookbook'
  | 'tiles'
  | 'rope'
  | 'blast'
  | 'flags'
  | 'potato'
  | 'floes'
  | 'chairs'
  | 'chickens'
  | 'crown'
  | 'coins'
  | 'moles'
  | 'sheep'
  | 'clock'
  | 'boules'
  | 'bells'
  | 'quip'
  | 'spy'
  | 'herd'
  | 'wave'
  | 'telephone'
  | 'survey'
  | 'split'
  | 'dictionary'
  | 'gossip'
  | 'swap'
  | 'smoke'
  | 'cows'
  | 'footsteps'
  | 'marina'
  | 'castle'
  | 'premium'
  | 'wesele'
  | 'baja'
  | 'tower'
  | 'ogien'
  | 'markt'
  | 'kuba'
  | 'spacer';

export interface GameInfo {
  id: GameId;
  title: string;
  tagline: string;
  minPlayers: number;
  /** Most players the game takes with a TV (default DEFAULT_MAX_PLAYERS). */
  maxPlayers?: number;
  /**
   * Games that work without a TV (every phone shows its own screen) have a tagline for that mode.
   * Without a TV there's no split screen, so the player limit is DEFAULT_MAX_PLAYERS.
   */
  noTv?: string;
  /** Co-op games (everybody wins or loses together) are left out of tournaments. */
  coop?: boolean;
  /** A game of its own with its own menus (Maluch Rallye Premium): left out of tournaments too. */
  standalone?: boolean;
}

export const GAMES: readonly GameInfo[] = [
  { id: 'trails', title: 'Trails', tagline: 'Steer your noodle. Touch nothing.', minPlayers: 2 },
  { id: 'quiz', title: 'Quiz', tagline: '10 questions. Fast fingers win.', minPlayers: 1, maxPlayers: 12 },
  { id: 'ballpark', title: 'Ballpark', tagline: 'Guess the number. Bet on the closest.', minPlayers: 1, maxPlayers: 12 },
  { id: 'kitchen', title: 'Pierogi Panic', tagline: 'Co-op cooking against the clock.', minPlayers: 1, coop: true },
  {
    id: 'rally',
    title: 'Maluch Rally', tagline: 'Little cars, big drifts. Up to 4.',
    minPlayers: 1,
    maxPlayers: 4,
    noTv: 'Racing on every phone. Up to 8 cars.',
  },
  { id: 'toty', title: 'To Ty!', tagline: 'Selfies, votes and doodles.', minPlayers: 3, maxPlayers: 12 },
  { id: 'bazgroly', title: 'Bazgroły', tagline: 'Draw it. Fake it. Spot the real title.', minPlayers: 3, maxPlayers: 12 },
  { id: 'pedal', title: 'Tour de Pierogi', tagline: 'Left, right, left – as fast as you can.', minPlayers: 1 },
  { id: 'fork', title: 'Fork Fight', tagline: 'Stab the pierogi. Spare the sock.', minPlayers: 1, maxPlayers: 12 },
  { id: 'parade', title: 'Pierogi Parade', tagline: 'Count your colour in the crowd.', minPlayers: 1, maxPlayers: 12 },
  { id: 'swap', title: 'Podmianka', tagline: 'Remember the shelves. Spot the swap.', minPlayers: 1, maxPlayers: 12 },
  { id: 'wesele', title: 'Wesele', tagline: 'A 3D disco polo wedding: win challenges, dodge the shots, last till 3:00.', minPlayers: 2 },
  { id: 'baja', title: 'Wybredna Baja', tagline: 'Feed the pickiest pomchi together. Trade clues. Find the cat.', minPlayers: 2 },
  { id: 'markt', title: 'Wo ist der Pieróg?', tagline: 'Hide-and-seek at the Vienna Christmas market. Beware of Krampus.', minPlayers: 2 },
  { id: 'tanks', title: 'Czołgi', tagline: 'Bouncing shells. Last tank rolling.', minPlayers: 2 },
  {
    id: 'mushroom',
    title: 'Grzybki',
    tagline: 'Run to the mushroom Babcia calls.',
    minPlayers: 2,
    noTv: 'Run to the mushroom Babcia calls. The pond is on every phone.',
  },
  {
    id: 'pushy',
    title: 'Pushy Pierogi',
    tagline: 'Shove everyone off the ice.',
    minPlayers: 2,
    noTv: 'Shove everyone off the ice. The pond is on every phone.',
  },
  { id: 'gallery', title: 'Strzelnica', tagline: 'Pop the ghosts. Spare the babcias.', minPlayers: 1 },
  { id: 'cookbook', title: 'Babcia’s Cookbook', tagline: 'Squeeze into the hole in the page.', minPlayers: 1 },
  { id: 'tiles', title: 'Kafelki', tagline: 'Paint the floor your colour.', minPlayers: 2 },
  { id: 'rope', title: 'Skakanka', tagline: 'Jump the kiełbasa rope. Faster and faster.', minPlayers: 1 },
  { id: 'blast', title: 'Petarda', tagline: 'Push a plunger. Pray it’s not the big one.', minPlayers: 2 },
  { id: 'flags', title: 'Babcia Mówi', tagline: 'Red up, white up – do what Babcia says.', minPlayers: 1 },
  { id: 'potato', title: 'Gorący Ziemniak', tagline: 'Pass the hot potato before it blows.', minPlayers: 2 },
  { id: 'floes', title: 'Kra', tagline: 'The ice cracks where you stand.', minPlayers: 1 },
  { id: 'chairs', title: 'Krzesła', tagline: 'Musical chairs – one seat fewer every time.', minPlayers: 2 },
  { id: 'chickens', title: 'Kurnik', tagline: 'Catch the hens. Bring them home.', minPlayers: 1 },
  { id: 'crown', title: 'Korona', tagline: 'Grab the crown. Keep it.', minPlayers: 2 },
  { id: 'coins', title: 'Grosze', tagline: 'Catch the coins. Dodge the pots.', minPlayers: 1 },
  { id: 'moles', title: 'Krety', tagline: 'Whack the moles in Babcia’s garden.', minPlayers: 1 },
  { id: 'sheep', title: 'Owieczki', tagline: 'Herd the sheep into your pen.', minPlayers: 1 },
  { id: 'clock', title: 'Minutnik', tagline: 'Stop the kitchen timer by feel.', minPlayers: 1 },
  { id: 'boules', title: 'Bule', tagline: 'Roll closest to the little pierogi.', minPlayers: 1 },
  { id: 'bells', title: 'Dzwonki', tagline: 'Ring the tune back. It keeps getting longer.', minPlayers: 1 },
  { id: 'quip', title: 'Riposta', tagline: 'Funniest answer wins the vote.', minPlayers: 3, maxPlayers: 12 },
  { id: 'spy', title: 'Szpieg', tagline: 'Everyone knows the word. Except the spy.', minPlayers: 3, maxPlayers: 12 },
  { id: 'herd', title: 'Zgodni', tagline: 'Answer like everybody else.', minPlayers: 3, maxPlayers: 12 },
  { id: 'wave', title: 'Fala', tagline: 'Read the clue. Find the spot.', minPlayers: 2, maxPlayers: 12 },
  { id: 'telephone', title: 'Głuchy Telefon', tagline: 'Draw it, guess it, draw that – watch it go wrong.', minPlayers: 3, maxPlayers: 12 },
  { id: 'survey', title: 'Ankieta', tagline: 'How many of you said yes? Guess – or bet on the guess.', minPlayers: 3, maxPlayers: 12 },
  { id: 'split', title: 'Pół na Pół', tagline: 'Finish the dilemma so the room splits in half.', minPlayers: 3, maxPlayers: 12 },
  { id: 'dictionary', title: 'Słownik', tagline: 'Define a made-up word. Then use it.', minPlayers: 3, maxPlayers: 12 },
  { id: 'gossip', title: 'Plotki', tagline: 'Answer honestly. Someone turns it into gossip.', minPlayers: 3, maxPlayers: 12 },
  { id: 'smoke', title: 'Fajki', tagline: 'Grab your colour. Puff it right.', minPlayers: 1 },
  { id: 'cows', title: 'Krówki', tagline: 'Lasso your cows. Drag them home.', minPlayers: 1 },
  { id: 'footsteps', title: 'Śladami Babci', tagline: 'Watch Babcia’s trail. Walk it from memory.', minPlayers: 1 },
  { id: 'marina', title: 'Przystań', tagline: 'Park your boat. Mind the paint.', minPlayers: 1 },
  { id: 'castle', title: 'Malbork Castle', tagline: 'Co-op archery. Hold the castle walls together.', minPlayers: 1, coop: true },
  { id: 'tower', title: 'Lodowa Wieża', tagline: 'Bounce off the walls. Chain combos to the top.', minPlayers: 1 },
  { id: 'ogien', title: 'Ogień i Lód', tagline: 'Fire and ice pierogi. Hold the doors for each other.', minPlayers: 2, maxPlayers: 10, coop: true },
  { id: 'kuba', title: 'Upij Kubę', tagline: 'Make the sober one laugh. Every laugh is a shot.', minPlayers: 3, maxPlayers: 10 },
  { id: 'spacer', title: 'Spacer z Bają', tagline: 'Walk the street. Anything weird? Turn back. Reach Exit 8.', minPlayers: 1, maxPlayers: 12 },
  {
    id: 'premium',
    title: 'Maluch Rallye Premium',
    tagline: 'Grand Prix, four cars, a garage full of items. Up to 4.',
    minPlayers: 1,
    maxPlayers: 4,
    standalone: true,
  },
];

export function gameInfo(id: GameId): GameInfo {
  return GAMES.find((g) => g.id === id)!;
}

/** Games you can pick in a room with (or without) a TV. */
export function gamesFor(noTv: boolean): readonly GameInfo[] {
  return noTv ? GAMES.filter((g) => g.noTv) : GAMES;
}

/** What the VIP has picked in the lobby: one game, or a tournament of several. */
export type Selection = GameId | 'tournament';

/** A tournament plays this many games by default, picked at random from the competitive ones. */
export const TOURNAMENT_GAMES = 5;
/** The VIP can set the length of a tournament between these. */
export const TOURNAMENT_MIN_GAMES = 2;
export const TOURNAMENT_MAX_GAMES = 10;
export const TOURNAMENT_MIN_PLAYERS = 2;
/** Games that can ever be in a tournament (the competitive ones). */
export const TOURNAMENT_CANDIDATES: readonly GameId[] = GAMES.filter((g) => !g.coop && !g.standalone).map((g) => g.id);
/** Tournament points for 1st, 2nd, 3rd… place in each game (ties share a place). */
export const TOURNAMENT_POINTS = [10, 7, 5, 3, 2, 1, 0, 0] as const;

export function tournamentPoints(place: number): number {
  return TOURNAMENT_POINTS[place - 1] ?? 0;
}

/** Games a tournament can pick from with these players: competitive ones that can start and aren't switched off. */
export function tournamentPool(connected: number, inRoom: number, off: readonly GameId[] = []): GameId[] {
  return GAMES.filter((g) => !g.coop && !g.standalone && !off.includes(g.id) && playerCountProblem(g, connected, inRoom) === null).map((g) => g.id);
}

/** How many games a tournament will play: what the VIP asked for, or fewer if not enough games are on. */
export function tournamentLength(wanted: number, poolSize: number): number {
  return Math.min(wanted, poolSize);
}

/** Why a tournament can't start, or null if it can. */
export function tournamentProblem(connected: number, inRoom: number, noTv = false, off: readonly GameId[] = []): string | null {
  if (noTv) return 'A tournament needs a TV.';
  if (connected < TOURNAMENT_MIN_PLAYERS) return `A tournament needs at least ${TOURNAMENT_MIN_PLAYERS} players.`;
  if (tournamentPool(connected, inRoom, off).length < TOURNAMENT_MIN_GAMES)
    return off.length ? `Switch on at least ${TOURNAMENT_MIN_GAMES} games that suit ${inRoom} players.` : `Not enough games for ${inRoom} players.`;
  return null;
}

/** Most players this game accepts in the given room mode. */
export function gameMaxPlayers(info: GameInfo, noTv = false): number {
  return noTv ? DEFAULT_MAX_PLAYERS : (info.maxPlayers ?? DEFAULT_MAX_PLAYERS);
}

/**
 * Why a game can't start with this many players in the room, or null if it can. `bots` are AI seats
 * that count towards the minimum (Głuchy Telefon), as long as at least one person plays.
 */
export function playerCountProblem(info: GameInfo, connected: number, inRoom: number, noTv = false, bots = 0): string | null {
  if (noTv && !info.noTv) return `${info.title} needs a TV.`;
  if (connected < 1 || connected + bots < info.minPlayers)
    return bots > 0 ? `${info.title} needs at least ${info.minPlayers} players and bots.` : `${info.title} needs at least ${info.minPlayers} players.`;
  const max = gameMaxPlayers(info, noTv);
  if (inRoom > max) return `${info.title} is for up to ${max} players.`;
  return null;
}

export interface LobbyOptions {
  /** Trails v2: power-ups. */
  powerups: boolean;
  /** TV sound effects. */
  sound: boolean;
  /** Pierogi Panic: how often orders arrive, 1 (relaxed) to 5 (chaos). */
  difficulty: number;
  /** Pierogi Panic: level to start from (1-based). */
  level: number;
  /** Malbork Castle: difficulty mode, 1-based index into SIEGE_MODES. */
  siege: number;
  /** Maluch Rally: item boxes on the track. */
  items: boolean;
  /** Maluch Rally: which tracks the cup is raced on (an id from RALLY_TRACKS). */
  track: string;
  /** Tournament: how many games (TOURNAMENT_MIN_GAMES to TOURNAMENT_MAX_GAMES). */
  tourGames: number;
  /** Tournament: play the short versions of the games. */
  tourShort: boolean;
  /** Tournament: games the VIP switched off (everything else can be drawn). */
  tourOff: GameId[];
  /** Tournament party mode: before every game, walk onto one of three games to vote for it. */
  tourParty: boolean;
  /** Głuchy Telefon: how many AI bots take a seat, 0 to 4 (needs ANTHROPIC_API_KEY on the worker). */
  telBots: number;
  /** Głuchy Telefon: how long the timers run, in % of the original times (TEL_TIME_MIN to TEL_TIME_MAX). */
  telTime: number;
}

/** Głuchy Telefon's timers at 100%: write, draw, describe and vote. */
export const TEL_BASE_MS = { write: 40_000, draw: 75_000, describe: 35_000, vote: 15_000 } as const;
export type TelTimer = keyof typeof TEL_BASE_MS;
/** Głuchy Telefon timer setting (% of TEL_BASE_MS): the default, the range and the slider's step. */
export const TEL_TIME_DEFAULT = 120;
export const TEL_TIME_MIN = 100;
export const TEL_TIME_MAX = 2 * TEL_TIME_DEFAULT;
export const TEL_TIME_STEP = 10;

/** A Głuchy Telefon setting as a valid one: on the slider's steps, within its range. */
export function cleanTelTime(v: unknown): number {
  const n = Math.round(Number(v) / TEL_TIME_STEP) * TEL_TIME_STEP;
  return Number.isFinite(n) ? Math.max(TEL_TIME_MIN, Math.min(TEL_TIME_MAX, n)) : TEL_TIME_DEFAULT;
}

/** How long one Głuchy Telefon timer runs with the `telTime` setting, in whole seconds (as ms). */
export function telTimerMs(timer: TelTimer, telTime: number = TEL_TIME_DEFAULT): number {
  return Math.round((TEL_BASE_MS[timer] * cleanTelTime(telTime)) / 100 / 1000) * 1000;
}

/** Głuchy Telefon: most AI bots the VIP can seat. */
export const TEL_MAX_BOTS = 4;

/** Głuchy Telefon: how many bots join `humans` players when the VIP asked for `wanted`: never more seats than MAX_PLAYERS. */
export function telBotSeats(humans: number, wanted: number): number {
  const k = Math.max(0, Math.min(TEL_MAX_BOTS, Math.floor(Number(wanted) || 0)));
  return Math.max(0, Math.min(k, MAX_PLAYERS - humans));
}

/**
 * The AI bots that will take a seat if `game` starts now: only Głuchy Telefon has them, and only with
 * a TV and the worker's AI switched on (`ai`).
 */
export function botSeats(game: GameId, options: LobbyOptions, humans: number, ai: boolean, noTv = false): number {
  return game === 'telephone' && ai && !noTv ? telBotSeats(humans, options.telBots) : 0;
}

export const DEFAULT_OPTIONS: LobbyOptions = {
  powerups: false,
  sound: true,
  difficulty: 3,
  level: 1,
  siege: 2,
  items: true,
  track: 'cup',
  tourGames: TOURNAMENT_GAMES,
  tourShort: true,
  tourOff: [],
  tourParty: false,
  telBots: 0,
  telTime: TEL_TIME_DEFAULT,
};

/**
 * Maluch Rally track choices: a cup of three different tracks, a cup of three hard ones,
 * or all three races on one kind of track (a new random layout each time).
 */
export const RALLY_TRACKS: readonly { id: string; name: string; hint: string; hard?: boolean; cup?: boolean }[] = [
  { id: 'cup', name: 'Mixed cup', hint: 'Three different tracks, mostly hard ones', cup: true },
  { id: 'hard', name: 'Hard cup', hint: 'Hairpins, S-bends and narrow barriers – drift!', cup: true, hard: true },
  { id: 'ring', name: 'Forest Ring', hint: 'Sweeping bends through the woods' },
  { id: 'kidney', name: 'Kidney Bend', hint: 'One long hook' },
  { id: 'clover', name: 'Clover Hills', hint: 'Three or four lobes' },
  { id: 'figure8', name: 'Figure Eight', hint: 'Over and under the bridge' },
  { id: 'town', name: 'Town Circuit', hint: 'Right-angle corners between the houses' },
  { id: 'speedway', name: 'Speedway', hint: 'Fast oval with a chicane' },
  { id: 'pass', name: 'Tatra Pass', hint: 'Switchbacks up a mountain', hard: true },
  { id: 'snake', name: 'Vistula Snake', hint: 'S-bend after S-bend', hard: true },
  { id: 'crown', name: 'Babcia’s Crown', hint: 'Six lobes, tight at every tip', hard: true },
];

export function rallyTrack(id: string) {
  return RALLY_TRACKS.find((t) => t.id === id) ?? RALLY_TRACKS[0];
}

export const DIFFICULTIES = [
  { name: 'Relaxed', pace: 1.6, ttl: 1.3 },
  { name: 'Easy', pace: 1.3, ttl: 1.15 },
  { name: 'Normal', pace: 1, ttl: 1 },
  { name: 'Hard', pace: 0.8, ttl: 0.9 },
  { name: 'Chaos', pace: 0.62, ttl: 0.8 },
  /** Orders twice as often as Normal, one more ticket on the rail at a time, and short tickets. */
  { name: 'Inferno', pace: 0.5, ttl: 0.75, extra: 1 },
] as const;

export function difficultyName(d: number) {
  return DIFFICULTIES[Math.max(1, Math.min(DIFFICULTIES.length, Math.round(d) || 3)) - 1].name;
}

/** Pierogi Panic levels, in order (details live with the game). */
export const KITCHEN_LEVELS = [
  { name: 'Babcia’s Kitchen', news: 'Potato & cheese pierogi, boiled' },
  { name: 'The Village Inn', news: 'New fillings: sauerkraut and meat' },
  { name: 'The Wedding Feast', news: 'Blueberries – and fried pierogi in the pans!' },
  { name: 'The Milk Bar', news: 'One long serving line – and the sink is miles away' },
  { name: 'The Mountain Hut', news: 'A cosy hut split by the big stove: go round it!' },
  { name: 'Wigilia', news: 'Christmas Eve: no meat, but kraut & mushroom pierogi – mix both on the board' },
] as const;

/**
 * Malbork Castle difficulty modes. `count` scales how many monsters come, `hp` how much they take,
 * `speed` how fast they walk, `dmg` how hard they hit the wall; `repair` is wall mended between waves.
 */
export const SIEGE_MODES = [
  { name: 'Easy', hint: 'Fewer, slower monsters and a thick wall', count: 0.7, hp: 1, speed: 0.8, dmg: 0.6, repair: 15 },
  { name: 'Normal', hint: 'A proper siege', count: 1, hp: 1, speed: 1, dmg: 1, repair: 10 },
  { name: 'Hard', hint: 'More monsters, tougher and faster', count: 1.25, hp: 1.2, speed: 1.1, dmg: 1.2, repair: 6 },
  { name: 'Nightmare', hint: 'The whole Bieszczady forest wants in', count: 1.5, hp: 1.35, speed: 1.22, dmg: 1.4, repair: 0 },
] as const;

export function siegeMode(n: number) {
  const i = Math.round(n);
  return SIEGE_MODES[(i >= 1 && i <= SIEGE_MODES.length ? i : 2) - 1];
}

/** Maluch Rally items. You pick one up from a ? box and fire it by lifting your thumb. */
export type RallyItem = 'boost' | 'butter' | 'pickle' | 'lid' | 'storm' | 'rocket' | 'bomb' | 'beet' | 'ghost' | 'lasso' | 'slipper';

export const RALLY_ITEM_IDS: readonly RallyItem[] = ['boost', 'butter', 'pickle', 'lid', 'storm', 'rocket', 'bomb', 'beet', 'ghost', 'lasso', 'slipper'];

export const RALLY_ITEMS: Record<RallyItem, { name: string; does: string }> = {
  boost: { name: 'Kompot Boost', does: 'A burst of speed – full speed on the grass, and it washes off barszcz' },
  butter: { name: 'Butter Slick', does: 'Dropped behind you – anyone who drives over it spins out' },
  pickle: { name: 'Pickle Missile', does: 'Chases the car in front of you and knocks its item away' },
  lid: { name: 'Pot Lid', does: 'Blocks the next hit – or bash into someone to spin them' },
  storm: { name: 'Thunderstorm', does: 'Slows everyone ahead of you and makes them drop their items' },
  rocket: { name: 'Maluch Rocket', does: 'Drives itself, very fast, and nothing can stop it' },
  bomb: { name: 'Cabbage Bomb', does: 'Lobbed down the road – it goes off and spins everyone near it' },
  beet: { name: 'Beet Splash', does: 'Barszcz on the windscreen of everyone ahead of you' },
  ghost: { name: 'Babcia’s Ghost', does: 'Go see-through and untouchable, and steal an item from someone ahead' },
  lasso: { name: 'Kiełbasa Lasso', does: 'Lasso the car ahead: it tows you, slows down, then you slingshot past' },
  slipper: { name: 'Babcia’s Kapeć', does: 'Babcia’s slipper flies straight for the leader – and whacks anyone near them' },
};

/** What's happening to a car right now (for the phone). */
export type RallyEffect = 'spin' | 'rocket' | 'boost' | 'shield' | 'slow' | 'ink' | 'ghost' | 'tow' | 'towed';

// ---------------------------------------------------------------------------
// Maluch Rallye Premium: its own game with named tracks, Grand Prix and four cars
// ---------------------------------------------------------------------------

export type KartId = 'maluch' | 'syrenka' | 'polonez' | 'tarpan';

/** Stats run from 1 to 5. Every car has 13 points in all. */
export interface KartStats {
  speed: number;
  accel: number;
  handling: number;
  offroad: number;
}

export const KARTS: readonly { id: KartId; name: string; blurb: string; paint: string; stats: KartStats }[] = [
  { id: 'maluch', name: 'Maluch 126p', blurb: 'The all-rounder. Good at everything, best at nothing.', paint: '#e8335a', stats: { speed: 4, accel: 3, handling: 3, offroad: 3 } },
  { id: 'syrenka', name: 'Syrenka 105', blurb: 'Light and nimble. Off the line in a blink, turns on a złoty.', paint: '#2fd6a8', stats: { speed: 2, accel: 5, handling: 5, offroad: 1 } },
  { id: 'polonez', name: 'Polonez Caro', blurb: 'Heavy and fast. Slow to wind up, unbeatable flat out.', paint: '#f2b705', stats: { speed: 5, accel: 2, handling: 3, offroad: 3 } },
  { id: 'tarpan', name: 'Tarpan 4×4', blurb: 'The farm truck. Grass, mud, verges – all road to it.', paint: '#7a8f3a', stats: { speed: 3, accel: 3, handling: 2, offroad: 5 } },
];

export function kartInfo(id: string) {
  return KARTS.find((k) => k.id === id) ?? KARTS[0];
}

export function isKartId(x: unknown): x is KartId {
  return typeof x === 'string' && KARTS.some((k) => k.id === x);
}

/** A named track: the same layout every time (built from `seed` and `shape`, a track shape id). */
export interface PremiumTrack {
  id: string;
  name: string;
  shape: string;
  seed: number;
  hint: string;
}

export const PREMIUM_TRACKS: readonly PremiumTrack[] = [
  { id: 'garden', name: 'Babcia’s Garden', shape: 'ring', seed: 1101, hint: 'Sweeping bends past the vegetable patch' },
  { id: 'kielbasa', name: 'Kiełbasa Speedway', shape: 'speedway', seed: 2207, hint: 'Flat out, then one wiggle' },
  { id: 'rynek', name: 'Market Square', shape: 'town', seed: 3313, hint: 'Right angles round the town hall' },
  { id: 'mazury', name: 'Mazury Lakes', shape: 'kidney', seed: 4409, hint: 'One long hook round the lake' },
  { id: 'meadow', name: 'Clover Meadow', shape: 'clover', seed: 5501, hint: 'Lobes and long sweepers' },
  { id: 'crossroads', name: 'Crossroads Eight', shape: 'figure8', seed: 6607, hint: 'Over the bridge and under it' },
  { id: 'krakow', name: 'Kraków Old Town', shape: 'town', seed: 7703, hint: 'Tight streets, tighter corners' },
  { id: 'vistula', name: 'Vistula Snake', shape: 'snake', seed: 8819, hint: 'S-bend after S-bend along the river' },
  { id: 'bieszczady', name: 'Bieszczady Woods', shape: 'ring', seed: 9901, hint: 'Deep in the forest, fast and narrow' },
  { id: 'tatra', name: 'Tatra Pass', shape: 'pass', seed: 10007, hint: 'Hairpins all the way up' },
  { id: 'crown', name: 'Babcia’s Crown', shape: 'crown', seed: 11113, hint: 'Six lobes, tight at every tip' },
  { id: 'nowahuta', name: 'Nowa Huta Eight', shape: 'figure8', seed: 12211, hint: 'Steelworks, a bridge and no mercy' },
];

export function premiumTrack(id: string) {
  return PREMIUM_TRACKS.find((t) => t.id === id) ?? PREMIUM_TRACKS[0];
}

/** Grand Prix: three tracks each, raced in order. */
export const PREMIUM_CUPS: readonly { id: string; name: string; color: string; tracks: readonly string[] }[] = [
  { id: 'pierogi', name: 'Pierogi Cup', color: '#f3cf6b', tracks: ['garden', 'kielbasa', 'rynek'] },
  { id: 'kompot', name: 'Kompot Cup', color: '#ff7ad1', tracks: ['mazury', 'meadow', 'crossroads'] },
  { id: 'barszcz', name: 'Barszcz Cup', color: '#e8335a', tracks: ['krakow', 'vistula', 'bieszczady'] },
  { id: 'babcia', name: 'Babcia Cup', color: '#b27bff', tracks: ['tatra', 'crown', 'nowahuta'] },
];

/** Maluch Rallye Premium before the race: the title screen, picking a Grand Prix or a track, then picking cars. */
export type PremiumPhase = 'title' | 'cups' | 'tracks' | 'karts';

/** No-TV Maluch Rally: what each phone needs to build the race locally. */
export interface RallyNet {
  /** Track seed and shape: every phone generates the same track from them. */
  seed: number;
  shape: string;
  /** Your car. */
  idx: number;
  items: boolean;
  cars: { name: string; color: ColorId }[];
  /** When the lights go green, in host clock ms. */
  goAt: number;
  /** Seconds left for the stragglers once someone finished (host clock ms deadline), or null. */
  closesAt: number | null;
  /** Between races: this race's result and the cup so far, in finishing order. */
  board?: { idx: number; time: number | null; pts: number; cup: number }[];
}

/** Fork Fight: what can land on the plate. Only the pierogi should be stabbed. */
export type ForkItem = 'pierogi' | 'sock' | 'slipper' | 'duck';

export interface PlayerSummary {
  id: string;
  name: string;
  color: ColorId;
  connected: boolean;
  vip: boolean;
  cosmetics?: CosmeticId[];
}

/** One slot on the Ballpark betting board. */
export interface BetSlot {
  /** Lower bound of this slot (the guess). `null` = "smaller than every guess". */
  value: number | null;
  /** Payout multiplier. */
  payout: number;
  /** Names of the players who guessed this value. */
  guessers: string[];
}

// ---------------------------------------------------------------------------
// Pierogi Panic (co-op kitchen)
// ---------------------------------------------------------------------------

export type Filling = 'potato' | 'cabbage' | 'meat' | 'berry' | 'mushroom' | 'wigilia';

/**
 * Fillings in crate order (crate `1` holds the first, `5` the fifth). Mushrooms only go into pierogi
 * mixed with sauerkraut: put both on a folding board and they become kraut & mushroom (`from`),
 * which comes from no crate.
 */
export const FILLINGS: readonly { id: Filling; name: string; hex: string; mixOnly?: boolean; from?: readonly [Filling, Filling] }[] = [
  { id: 'potato', name: 'Potato & cheese', hex: '#f3cf6b' },
  { id: 'cabbage', name: 'Sauerkraut', hex: '#a9c94a' },
  { id: 'meat', name: 'Meat', hex: '#c0583a' },
  { id: 'berry', name: 'Blueberry', hex: '#5a4bb5' },
  { id: 'mushroom', name: 'Mushrooms', hex: '#8a4a22', mixOnly: true },
  { id: 'wigilia', name: 'Kraut & mushroom', hex: '#7d8f4a', from: ['cabbage', 'mushroom'] },
];

/** What two ingredients on one folding board make, or null if they don't go together. */
export function mixFillings(a: Filling, b: Filling): Filling | null {
  return FILLINGS.find((x) => x.from && ((x.from[0] === a && x.from[1] === b) || (x.from[0] === b && x.from[1] === a)))?.id ?? null;
}

/** The crates a dish needs: itself, or the ingredients it's mixed from. */
export function ingredientsOf(f: Filling): Filling[] {
  return [...(FILLINGS.find((x) => x.id === f)?.from ?? [f])];
}

export function fillingInfo(f: Filling) {
  return FILLINGS.find((x) => x.id === f)!;
}

/** Something a cook can carry or put down. */
export type KitchenItem =
  | { k: 'flour' }
  | { k: 'dough' }
  | { k: 'fill'; f: Filling }
  | { k: 'raw'; f: Filling }
  /** A clean plate, optionally with boiled (or fried) pierogi on it. */
  | { k: 'plate'; f?: Filling; fried?: boolean }
  | { k: 'dirty'; n: number };

export type KitchenMiniKind = 'roll' | 'fold' | 'boil' | 'fry' | 'wash';

export interface KitchenMini {
  /** Unique per started minigame, so stale messages can be ignored. */
  id: number;
  kind: KitchenMiniKind;
  f?: Filling;
}

// ---------------------------------------------------------------------------
// To Ty! ("That's you!": selfies, votes about each other, doodles on photos)
// ---------------------------------------------------------------------------

/** Selfies are square JPEG data URLs. Phones shrink them until they fit. */
export const PHOTO_SIZE = 320;
export const MAX_PHOTO_CHARS = 56_000;
/** Doodles live on a 1000 × 1000 canvas laid over the photo. */
export const DOODLE_SPACE = 1000;
export const DOODLE_COLORS = ['#2a120a', '#fff4dc', '#ff3d6e', '#ffd23f', '#2fd6a8', '#4f9dff', '#ff8a2a', '#b27bff'] as const;
export const DOODLE_WIDTHS = [10, 24, 48] as const;
/** Upper bound on points in one doodle, which keeps a doodle message well under the relay limit. */
export const MAX_DOODLE_POINTS = 2500;
/** One stroke: [colour index, width index, x0, y0, x1, y1, …] with coordinates in 0..DOODLE_SPACE. */
export type Stroke = number[];

export interface TyPlayer {
  id: string;
  name: string;
  color: ColorId;
}

// ---------------------------------------------------------------------------
// Bazgroły ("scribbles": draw a secret prompt, everyone else makes up fake titles)
// ---------------------------------------------------------------------------

/** Longest fake title a player can type. */
export const MAX_TITLE_LENGTH = 40;

// ---------------------------------------------------------------------------
// What a phone should show. The host sends a view only when it changes,
// and re-sends the current one when a phone reconnects.
// ---------------------------------------------------------------------------

export type PhoneView =
  | {
      v: 'lobby';
      vip: boolean;
      selected: Selection;
      options: LobbyOptions;
      /** Only filled for the VIP (used for kicking). */
      players: PlayerSummary[];
      playerCount: number;
      vipName: string;
      /** The worker has an AI key, so AI bots can be switched on. */
      ai?: boolean;
      /** Lobby bone currency earned by feeding Baja (shown once > 0). */
      bones?: number;
      owned?: CosmeticId[];
      equipped?: CosmeticId[];
      /** Active Baja feeding minigame on this player's phone. */
      bajaFeed?: { key: number };
    }
  | { v: 'wait'; title: string; text?: string; icon?: string }
  | {
      v: 'trails';
      phase: 'countdown' | 'play' | 'dead' | 'roundOver';
      score: number;
      target: number;
      round: number;
      /** Name of the round winner when phase === 'roundOver'. */
      winner?: string | null;
    }
  | {
      v: 'quiz';
      phase: 'answer' | 'locked';
      q: number;
      total: number;
      /** Deadline in host clock ms (see the `now` field of the view message). */
      endsAt: number;
      picked: number | null;
    }
  | { v: 'quizResult'; correct: boolean | null; points: number; total: number; rank: number }
  | { v: 'bpGuess'; q: number; total: number; question: string; unit: string; endsAt: number; submitted: number | null }
  | { v: 'bpBet'; slots: BetSlot[]; unit: string; endsAt: number; picked: number | null }
  | { v: 'bpResult'; guessWon: boolean; betWon: boolean; points: number; total: number }
  | {
      v: 'kitchen';
      phase: 'prep' | 'play' | 'over';
      hold: KitchenItem | null;
      /** What the action button does right now ("Take flour"), or null if nothing. */
      hint: string | null;
      mini: KitchenMini | null;
      score: number;
      /** 1-based level number and how many levels there are. */
      level: number;
      levels: number;
    }
  /**
   * Malbork Castle: the phone is a bow. `wall` is the castle wall's health in per cent; `phase` break is the
   * pause before a wave (`title` names it), won/lost the end. You can shoot in play and break.
   * The volley skill: `volley` triple shots still loaded (0 = off); while it's off, `skillAt` is the host
   * time (ms) it's ready again (absent: ready now) and `skillCool` the whole cooldown (ms).
   */
  | {
      v: 'castle';
      phase: 'break' | 'play' | 'won' | 'lost';
      wave: number;
      waves: number;
      wall: number;
      score: number;
      kills: number;
      volley: number;
      skillAt?: number;
      skillCool: number;
      title?: string;
      text?: string;
    }
  /** Maluch Rally. `pos` is your current race position (1-based) out of `of`. */
  | {
      v: 'rally';
      phase: 'countdown' | 'race' | 'finished' | 'standings';
      race: number;
      races: number;
      lap: number;
      laps: number;
      pos: number;
      of: number;
      item: RallyItem | null;
      fx: RallyEffect | null;
      /** With a TV: your drift (0 none, 1 drifting, 2 blue sparks, 3 orange sparks), so the brake button can glow. */
      drift?: number;
      /** Only in rooms without a TV: the phone shows the race itself. */
      net?: RallyNet;
    }
  /**
   * Maluch Rallye Premium menus. The VIP drives the title screen and picks a Grand Prix (`cursor` is
   * the highlighted cup or track); then everyone picks a car and says they're ready.
   */
  | {
      v: 'premium';
      phase: PremiumPhase;
      vip: boolean;
      vipName: string;
      cursor: number;
      kart: KartId;
      ready: boolean;
      readyCount: number;
      total: number;
      /** What's being raced (Grand Prix or track name), once chosen. */
      event?: string;
    }
  /** To Ty! Take a selfie. `rev` is the host's version of your photo (null = none yet). */
  | { v: 'tySelfie'; id: string; endsAt: number; rev: number | null; done: boolean }
  /** To Ty! Vote for a player. `ph` maps player id → photo version, so the phone can fetch missing photos. */
  | {
      v: 'tyVote';
      q: number;
      total: number;
      question: string;
      double: boolean;
      endsAt: number;
      players: TyPlayer[];
      ph: Record<string, number>;
      picked: string | null;
    }
  | { v: 'tyDraw'; prompt: string; subject: TyPlayer; ph: Record<string, number>; endsAt: number; done: boolean }
  /** To Ty! Vote for the best doodle, by the letter shown on the TV. */
  | { v: 'tyPick'; endsAt: number; letters: string[]; mine: number | null; picked: number | null }
  | {
      v: 'tyResult';
      kind: 'vote' | 'doodle';
      points: number;
      total: number;
      /** Vote rounds: the room's pick(s) and whether you matched them. */
      winners?: string[];
      matched?: boolean;
      /** Votes you (or your doodle) received. */
      votes: number;
    }
  /** Tour de Pierogi. `goAt` (host clock ms) is when pedalling starts; `place`/`pts` once you've finished or the heat is over. */
  | {
      v: 'pedal';
      phase: 'countdown' | 'race' | 'done' | 'heatOver';
      heat: number;
      heats: number;
      goal: number;
      goAt: number;
      place: number | null;
      pts: number;
      total: number;
    }
  /**
   * Fork Fight. The plate opens at `startAt` (host clock ms); `steps` say what lands on it and when
   * (ms after it opens). `stab` is your reaction in ms, or a foul code (-1 too early, -2 a fake).
   */
  | {
      v: 'fork';
      phase: 'play' | 'result';
      round: number;
      rounds: number;
      startAt: number;
      steps: { k: ForkItem; at: number; dur: number }[];
      stab: number | null;
      place: number | null;
      pts: number;
      total: number;
    }
  /** Pierogi Parade. Count the `color` pierogi until `endsAt` (host clock ms). */
  | {
      v: 'parade';
      phase: 'ready' | 'count' | 'result';
      round: number;
      rounds: number;
      color: string;
      colorName: string;
      endsAt: number;
      res: { n: number | null; answer: number; pts: number; total: number } | null;
    }
  /**
   * Podmianka: remember the shelves on the TV; after the curtain, tap the thing that's new.
   * `items` are sprite URLs of what's on the shelves now (only once you're allowed to pick).
   */
  | {
      v: 'swap';
      phase: 'look' | 'curtain' | 'pick' | 'result';
      round: number;
      rounds: number;
      endsAt: number;
      items: string[] | null;
      picked: number | null;
      res: { correct: boolean; answer: number; added: string; removed: string; removedSrc: string; pts: number; total: number } | null;
    }
  /**
   * Wesele: what your phone shows right now. `key` changes with every new task (phones reset their
   * input and answers carry it back). Times are host clock ms. `drunk` 0–5 makes the phone harder to use.
   */
  | {
      v: 'wesele';
      phase: 'intro' | 'song' | 'toast' | 'play' | 'result' | 'wait' | 'out' | 'end';
      key: number;
      song: number;
      songs: number;
      clock: string;
      drunk: number;
      total: number;
      endsAt: number;
      done: boolean;
      /** The song's title, and whether the żurek is being served. */
      title?: string;
      zurek?: boolean;
      /** The toast: what you picked (null: not yet). */
      toast?: 'drink' | 'kompot' | null;
      /**
       * The challenge you're playing. `goAt`/`endAt` bound the timed part. `need` twirls; `line` to pour
       * to; `len` moves to repeat from `inputAt`; train `beat` ms × `beats`; pair partner and task.
       */
      ch?: {
        id: WeseleChallenge;
        goAt: number;
        endAt: number;
        need?: number;
        line?: number;
        len?: number;
        inputAt?: number;
        beat?: number;
        beats?: number;
        pair?: { title: string; button: string; partner: string; partnerColor: ColorId | null };
      };
      /** How the last task went for you: won, safe, drank (or passed out). */
      result?: { verdict: 'win' | 'safe' | 'drink' | 'out' | 'toast' | 'kompot' | 'end'; big: string; text: string; pts: number };
      /** Why you're waiting. */
      text?: string;
    }
  /**
   * Wybredna Baja (team version): everyone builds one plate. `mine` are the parts you pick; `plate`
   * is the team's picks so far (null: not picked). `clues` are your secret clues (text). `cat`: you are
   * secretly the neighbour's cat this craving. `key` changes every craving.
   */
  /**
   * Wo ist der Pieróg?: hide-and-seek at the Christmas market. `key` changes every round. Spots are
   * indexes into SPOTS in games/markt/logic.ts. Times are host clock ms. The hider's spot is only ever
   * in the hider's own view (`hideAt`). `seekers` lists where everyone else is (also shown on the TV).
   */
  | {
      v: 'markt';
      phase: 'intro' | 'hide' | 'hunt' | 'lauf' | 'result' | 'end';
      key: number;
      round: number;
      rounds: number;
      role: 'hider' | 'seeker';
      hider: string;
      hiderColor: ColorId | null;
      endsAt: number;
      total: number;
      crowds: Record<string, number>;
      seekers: { id: string; name: string; color: ColorId; at: number }[];
      /** Hider only. */
      hideAt: number | null;
      trickReadyAt: number;
      sneakUsed: boolean;
      /** Seeker only. */
      at: number;
      walkingTo: number | null;
      arriveAt: number;
      boosted: boolean;
      sniffReadyAt: number;
      clue: { at: number; clue: 'here' | 'hot' | 'warm' | 'cold' } | null;
      seller: number;
      lauf?: { startAt: number; endAt: number; attacks: [number, number][]; done: number[] };
      result?: { big: string; text: string; good: boolean; pts: number };
    }
  | {
      v: 'baja';
      phase: 'intro' | 'build' | 'taste' | 'reveal' | 'vote' | 'cat' | 'end';
      key: number;
      round: number;
      rounds: number;
      tryN: number;
      tries: number;
      parts: number;
      endsAt: number;
      total: number;
      mine: number[];
      owners: { name: string; color: ColorId }[];
      plate: (number | null)[];
      ready: boolean;
      clues: string[];
      treats: number;
      cat: boolean;
      catRound: boolean;
      history: { plate: number[]; hits: number }[];
      answer: number[] | null;
      players: { id: string; name: string; color: ColorId }[];
      voted: string | null;
      result?: { big: string; text: string; good: boolean; pts: number };
    }
  /**
   * Arena games (Czołgi, Grzybki, Pushy Pierogi, Strzelnica, Babcia’s Cookbook, Kafelki, Skakanka, Petarda,
   * Babcia Mówi): the phone is a joystick plus up to two buttons, and the game itself is on the TV. See `PadButton`.
   */
  | PadView
  /** Jackbox-style screens shared by the word, drawing and voting games (see `AskView`). */
  | AskView
  /**
   * Fajki. `hand`: empty (GRAB), reaching for the tray, holding a cigarette of your colour (`left` of
   * CIG_LENGTH still to smoke), or coughing until `coughUntil` (host clock ms). The game ends at `endsAt`.
   */
  | {
      v: 'smoke';
      phase: 'ready' | 'play' | 'over';
      goAt: number;
      endsAt: number;
      hand: 'empty' | 'reach' | 'cig' | 'cough';
      left: number;
      coughUntil: number;
      /** Bumped on every grab, so the phone can reset its gesture. */
      n: number;
    }
  /** Bazgroły: draw your secret prompt on a blank page. */
  | { v: 'bzDraw'; prompt: string; round: number; rounds: number; endsAt: number; done: boolean }
  /**
   * Bazgroły: make up a title for the drawing on the TV (`yours`: it's your drawing, so just watch).
   * `lie` is what you handed in; `error` says why the last one was turned down.
   */
  | { v: 'bzLie'; n: number; of: number; artist: string; yours: boolean; endsAt: number; lie: string | null; error?: string }
  /** Bazgroły: pick the real title. `own` are the options you wrote, which you can't pick. */
  | { v: 'bzGuess'; artist: string; yours: boolean; options: string[]; own: number[]; endsAt: number; picked: number | null }
  /**
   * Bazgroły: how the last drawing went for you. As the artist, `found` people guessed it.
   * As a guesser, `correct` says if you found the truth, and `fooledBy` names whose lie you fell
   * for ('' for one of the game's own decoys). `fooled` is how many fell for your lie.
   */
  | {
      v: 'bzResult';
      truth: string;
      yours: boolean;
      points: number;
      total: number;
      found: number;
      correct: boolean | null;
      fooledBy: string | null;
      fooled: number;
    }
  | {
      v: 'results';
      game: GameId;
      place: number;
      score: number;
      players: number;
      vip: boolean;
      /** Co-op games: the team result instead of a place (`unit` names the score, "tips" by default). */
      coop?: { stars: number; score: number; unit?: string };
      /** Rooms without a TV: the final scores and party standings that the TV would show. */
      board?: { name: string; color: ColorId; score: number; place: number; party: number }[];
      /** In a tournament: this was game `game` of `games`; what you earned and where you stand. */
      tour?: { game: number; games: number; next: GameId | null; gained: number; points: number; place: number; vote?: boolean };
    }
  /** The end of a tournament. */
  | { v: 'tourResults'; place: number; points: number; players: number; vip: boolean };

/**
 * A generic phone screen for the word, drawing and voting games (Riposta, Szpieg, Zgodni, Fala,
 * Głuchy Telefon, Dzwonki): a title, a time bar and one kind of input. The phone answers with an
 * `ask` message carrying the view's `key`, so a late answer to an old question can be ignored.
 * Drawn by `client/src/phone/ask.tsx`.
 */
export interface AskView {
  v: 'ask';
  game: GameId;
  /** Changes with every new question: the phone resets its input, and answers carry it back. */
  key: number;
  /** Small line at the top, e.g. "Round 1 / 3". */
  note?: string;
  /** The big line: the question or the instruction. */
  title: string;
  /** Smaller text under the title. */
  text?: string;
  /** Colour for the title (hex). */
  accent?: string;
  /** Host clock ms when time runs out (shown as a shrinking bar). */
  endsAt?: number;
  /** Your score so far, shown in the corner (omit to hide it). */
  score?: number;
  /** A drawing to show above the input (e.g. Głuchy Telefon: describe this). */
  pic?: Stroke[];
  input: AskInput;
}

export type AskInput =
  /** Nothing to do: a message, e.g. "Waiting for the others" or how the round went for you. */
  | { k: 'none'; big?: string; mood?: 'happy' | 'wow' | 'dead' | 'sleep'; good?: boolean }
  /**
   * Type an answer (sent as `{ t: 'ask', key, text }`). `sent` is what the host already has (the phone
   * then shows it and waits), `error` why the last one was turned down. With `auto`, a button labelled
   * so (e.g. "🎲 Answer for me") sends `{ t: 'ask', key, auto: true }`.
   */
  | { k: 'text'; placeholder?: string; max: number; sent: string | null; error?: string; auto?: string; button?: string }
  /**
   * Pick one option (sent as `{ t: 'ask', key, i }`). `off` options can't be picked (e.g. your own answer);
   * `sub` is a small line under an option's label; `color` its background.
   */
  | { k: 'choice'; options: { label: string; sub?: string; color?: string; off?: boolean }[]; picked: number | null; grid?: boolean }
  /**
   * A slider (sent as `{ t: 'ask', key, n }` on "Lock in"). `left`/`right` label the two ends. With
   * `dial`, it's a half circle you drag a needle around instead (min on the left, max on the right).
   * With `live`, there is no button: every time you let go the value is sent, and you can keep moving
   * it (`sent` is then the value the host has, and the slider starts there).
   */
  | { k: 'slider'; min: number; max: number; step: number; start?: number; left?: string; right?: string; unit?: string; sent: number | null; button?: string; dial?: boolean; live?: boolean }
  /**
   * Big keys: every tap is sent straight away as `{ t: 'ask', key, i }` (e.g. Dzwonki's bells).
   * `off` greys them all out; `lit` lights one key (e.g. while the host plays a tune back).
   */
  | { k: 'keys'; keys: { label: string; color: string }[]; off?: boolean; lit?: number | null }
  /** Draw on the doodle pad (sent as `{ t: 'ask', key, strokes }`); `sent` once the host has it. */
  | { k: 'draw'; prompt: string; sent: boolean };

/** A button on the arena pad. */
export interface PadButton {
  label: string;
  /** Background colour (hex); defaults to the player's colour. */
  color?: string;
  /** Host clock ms until which the button is cooling down (drawn as a filling ring); omit when ready. */
  readyAt?: number;
  /** Cooldown length in ms, so the ring can show how far along it is. */
  cool?: number;
  /** Greyed out and ignored. */
  off?: boolean;
}

/** The arena pad: a joystick (sent as `stick`) and buttons (sent as `btn`). */
export interface PadView {
  v: 'pad';
  /** 'vote': walking onto the next game in a party-mode tournament. */
  game: GameId | 'vote';
  /**
   * ready: the round is about to start (the stick works, buttons don't yet);
   * play: go; out: knocked out of this round, watch the TV; over: the round is over.
   */
  phase: 'ready' | 'play' | 'out' | 'over';
  round: number;
  rounds: number;
  /** Big line ("Run to the RED mushroom!", "You’re out!"). */
  title?: string;
  /** Small line under it. */
  text?: string;
  /** Colour for the title (hex). */
  accent?: string;
  /** 0–2 buttons, shown side by side under the joystick. */
  buttons: PadButton[];
  /** Hide the joystick (e.g. while out). */
  noStick?: boolean;
  /** Little stats in the top bar, e.g. [{ k: 'Armour', v: '♥♥♡' }]. */
  stats?: { k: string; v: string }[];
  score: number;
  /** Only in rooms without a TV: the phone shows the arena itself (Grzybki, Pushy Pierogi). */
  net?: ArenaNet;
}

/** No-TV arena games: what each phone needs to build the arena locally. */
export interface ArenaNet {
  /** Everybody in the arena, in player-index order. */
  players: { name: string; color: ColorId }[];
  /** You. */
  idx: number;
  /** Builds the same arena on every phone (Grzybki: the number of mushrooms; Pushy Pierogi: how the ice is cut). */
  seed: number;
  /** When the round's countdown ends (host clock ms). */
  goAt: number;
}

/** No-TV arena games that stream their arena to the phones. */
export type ArenaNetGame = 'mushroom' | 'pushy';

// ---------------------------------------------------------------------------
// Phone -> host (relayed by the Durable Object)
// ---------------------------------------------------------------------------

export type PhoneMsg =
  | { t: 'join'; name: string; color: ColorId }
  /** Trails steering: sent only when the pressed state changes. */
  | { t: 'steer'; l: boolean; r: boolean }
  | { t: 'answer'; i: number }
  | { t: 'guess'; value: number }
  | { t: 'bet'; slot: number }
  /** Joystick, each axis -100..100, +y is down / towards the player (arena games and Pierogi Panic: walk; Maluch Rally: x steers, -y is gas, +y brakes – or drifts while turning). Sent when it changes (throttled). */
  | { t: 'stick'; x: number; y: number }
  /** Arena pad: button `b` (index in the view's `buttons`) went down (`on`) or up. */
  | { t: 'btn'; b: number; on: boolean }
  /**
   * Malbork Castle bow: aiming (sent while the drag changes, throttled), loosing the arrow, or easing off.
   * `a` is the angle in degrees from straight up (negative is left), `p` the draw 0–100, `c` a fully charged draw.
   */
  | { t: 'bow'; ev: 'aim' | 'fire' | 'cancel'; a: number; p: number; c?: boolean }
  /** Pierogi Panic action button; Maluch Rally: use your item (sent when the thumb lifts); Malbork Castle: the volley skill. */
  | { t: 'act' }
  /** No-TV Maluch Rally: where my car is (~15 times a second). `r` is the race number; `d` is the drift (0 none, 1 drifting, 2 blue sparks, 3 orange sparks). */
  | { t: 'car'; r: number; x: number; z: number; a: number; v: number; d?: number }
  /** Pierogi Panic station minigame: progress (0..1), finished or abandoned. */
  | { t: 'mini'; id: number; ev: 'prog' | 'done' | 'cancel'; p?: number }
  /** To Ty! selfie as a JPEG data URL, '' to skip and be a pierogi, or 'keep' for last game's photo. */
  | { t: 'selfie'; data: string }
  /** To Ty! Ask the host for photos this phone is missing. */
  | { t: 'photos'; ids: string[] }
  /** To Ty! Vote for a player. */
  | { t: 'vote'; id: string }
  /** To Ty! Vote for a doodle, by its position in the gallery. Bazgroły: pick a title, by its position. Podmianka: the shelf slot you think is new. */
  | { t: 'pick'; i: number }
  /** To Ty! doodle on a photo; Bazgroły drawing of your prompt. */
  | { t: 'doodle'; strokes: Stroke[] }
  /** Tour de Pierogi: strokes pedalled so far in heat `h` (sent a few times a second while it changes). */
  | { t: 'pedal'; h: number; n: number }
  /** Fork Fight: your stab in round `r`: reaction in ms, or -1 (too early) / -2 (stabbed a fake). */
  | { t: 'fork'; r: number; ms: number }
  /** Pierogi Parade: your count in round `r` (sent while it changes). */
  | { t: 'count'; r: number; n: number }
  /**
   * Wesele, for task `key`: your toast `choice`, or a challenge result `v` (twirls, taps, pour level,
   * ms after NOW!, ms taken for the moves, average ms off the beat). `live` updates (so the TV can show
   * progress) don't count as your answer. `moves` are the duck-dance moves you tapped.
   */
  /**
   * Wo ist der Pieróg?, for round `key`. Hider: `hide` a spot, then tricks: `fake` sighting at a spot,
   * send the `seller` to a seeker, `sneak` to a next-door spot. Seeker: `walk` to a next-door spot,
   * `sniff`, `drink` a glühwein, `nein` to the watch seller. On the ice: `dodge` attack `i` with a
   * move, `at` ms after it showed (measured on the phone, host clock).
   */
  | {
      t: 'markt';
      key: number;
      hide?: number;
      fake?: number;
      seller?: string;
      sneak?: number;
      walk?: number;
      sniff?: boolean;
      drink?: boolean;
      nein?: boolean;
      dodge?: { i: number; move: 'jump' | 'duck' | 'swerve'; at: number };
    }
  | { t: 'wesele'; key: number; choice?: 'drink' | 'kompot'; v?: number; live?: boolean; moves?: number[] }
  /** Wybredna Baja: your plate for try `tryN` of craving `round` (one option index per row). */
  /** Wybredna Baja, for craving `key`: pick `opt` for `part`, say you're `ready`, give a `treat`, or `vote` for the cat. */
  | { t: 'baja'; key: number; part?: number; opt?: number; ready?: boolean; treat?: boolean; vote?: string }
  /** Fajki: reach for the cigarette in front of you. */
  | { t: 'grab' }
  /** Fajki: started pulling on the cigarette (`pull`), or let go: puff quality `q` (0–1) and how it went (`v`, see Verdict). */
  | { t: 'puff'; ev: 'pull' | 'blow'; q?: number; v?: number }
  /**
   * Maluch Rallye Premium menus. VIP: `mode` (i 0 = Grand Prix, 1 = tracks), `hover` a cup or track,
   * `go` (race what's highlighted), `back`. Everybody: `kart` (i is the index in KARTS) and `ready` (on).
   */
  | { t: 'prem'; a: 'mode' | 'hover' | 'go' | 'back' | 'kart' | 'ready'; i?: number; on?: boolean }
  /** Bazgroły: a fake title for the drawing on the TV, or `auto` to have the game make one up. */
  | { t: 'lie'; text: string; auto?: boolean }
  /** Answer to an `AskView` (`key` is the view's key): a text, an option or key, a number or a drawing. */
  | { t: 'ask'; key: number; text?: string; auto?: boolean; i?: number; n?: number; strokes?: Stroke[] }
  // VIP-only actions (the host ignores them from anybody else)
  | { t: 'select'; game: Selection }
  | { t: 'option'; key: keyof LobbyOptions; value: boolean | number | string | string[] }
  | { t: 'start' }
  | { t: 'kick'; id: string }
  /** Play the same game again – or, in a tournament, go on to the next game. */
  | { t: 'again' }
  | { t: 'lobby' }
  /** Lobby Baja feeding minigame & cosmetic shop actions. */
  | { t: 'bajaFeedDone'; key: number; fed: number }
  | { t: 'buyCosmetic'; id: CosmeticId }
  | { t: 'toggleCosmetic'; id: CosmeticId };

// ---------------------------------------------------------------------------
// Host -> phone (relayed by the Durable Object)
// ---------------------------------------------------------------------------

export type HostToPhone =
  /** Sent to a phone the host does not know yet (or no longer knows). */
  | { t: 'hello'; taken: ColorId[]; full: boolean; inGame: boolean; max?: number }
  | { t: 'joinError'; reason: string; taken: ColorId[] }
  /** `now` is the host's clock when sending, so phones can convert `endsAt` deadlines. */
  | { t: 'view'; view: PhoneView; me: { name: string; color: ColorId; vip: boolean }; now: number; noTv?: boolean }
  | { t: 'buzz'; pattern: number[] }
  /** To Ty! A player's selfie (`data` '' = no photo, show their pierogi). */
  | { t: 'photo'; id: string; rev: number; data: string }
  /**
   * No-TV Maluch Rally, ~15 times a second: where everything is. `r` is the race number.
   * c: per car [x, z, heading, speed, effect bits (RALLY_FX_BITS)]; b: indices of boxes that are gone;
   * s: per butter slick [x, z, h, heading, kind (index in HAZARDS)]; p: per missile [d, lateral, kind (0 pickle, 1 slipper)];
   * k: per cabbage [d, lateral, speed, age]; x: per blast [x, z, h, age, radius].
   */
  | { t: 'rs'; r: number; c: number[]; b: number[]; s: number[]; p: number[]; k: number[]; x: number[] }
  /** No-TV Maluch Rally: something happened to your car (you used an item, or got hit). */
  | { t: 'rfx'; r: number; use?: RallyItem; hit?: RallyItem; blocked?: boolean; by?: string; lost?: RallyItem; got?: string; tow?: number; spent?: boolean }
  /**
   * No-TV arena games, ~15 times a second: the arena's state (`s`, a flat list of numbers laid out
   * by each game's `net.ts`) at host time `at` in round `r`, and the game's events since the last one (`e`).
   */
  | { t: 'as'; g: ArenaNetGame; r: number; at: number; s: number[]; e?: unknown[] }
  | { t: 'kicked' };

/** Effect bits in a no-TV rally snapshot. */
export const RALLY_FX_BITS = { spin: 1, rocket: 2, boost: 4, shield: 8, slow: 16, ghost: 32, parked: 64, drift: 128, sparks: 256, superSparks: 512, ink: 1024 } as const;
/** A car towing another on a Kiełbasa Lasso has (index of the towed car + 1) << RALLY_TOW_SHIFT in its effect bits. */
export const RALLY_TOW_SHIFT = 12;
/** Numbers per car in the snapshot's `c` array. */
export const RALLY_CAR_STRIDE = 5;

/** Extra messages the Durable Object itself sends to phones. */
export type ServerToPhone =
  | HostToPhone
  | { t: 'host'; online: boolean }
  | { t: 'err'; code: 'no_room' | 'bad_request' };

// ---------------------------------------------------------------------------
// Host <-> Durable Object
// ---------------------------------------------------------------------------

export type HostToServer =
  | { t: 'to'; ids: string[]; m: HostToPhone }
  | { t: 'all'; m: HostToPhone }
  /** Close a player's connection (after kicking them). */
  | { t: 'drop'; id: string }
  /** A frame or WebRTC signalling for one second screen. */
  | { t: 'screen'; id: string; m: HostToScreen };

export type ServerToHost =
  /** Sent right after the host (re)connects: ids of phones (and second screens) currently connected. */
  | { t: 'room'; code: string; players: string[]; screens?: string[] }
  | { t: 'conn'; id: string }
  | { t: 'disc'; id: string }
  | { t: 'msg'; id: string; m: PhoneMsg }
  /** A second screen connected / went away / sent a signalling message. */
  | { t: 'sconn'; id: string }
  | { t: 'sdisc'; id: string }
  | { t: 'smsg'; id: string; m: MirrorSignal };

// ---------------------------------------------------------------------------
// Second screens: a TV somewhere else that shows what the host TV shows
// ---------------------------------------------------------------------------
//
// The host TV sends every second screen its state as data: the controller and the running game,
// copied object by object (client/src/lib/replica), plus the calls it makes to draw and to play
// sounds. The screen draws the TV itself from that. Frames go over a WebRTC data channel when
// one connects (the Durable Object relays the signalling), and through the Durable Object until
// then. Players by the second screen join with their phones as usual, so two groups far apart
// play in one room.

/** Second screens a room takes at once. */
export const MAX_SCREENS = 4;

/** An ICE candidate as JSON (RTCIceCandidateInit, which the Worker's types don't have). */
export interface IceJson {
  candidate?: string;
  sdpMid?: string | null;
  sdpMLineIndex?: number | null;
  usernameFragment?: string | null;
}

/** Second screen → host. */
export type MirrorSignal =
  /** Whenever its socket opens, or when it lost track of the frames: send everything again. */
  | { t: 'hello' }
  | { t: 'answer'; sdp: string }
  | { t: 'ice'; c: IceJson };

/**
 * One frame of the host TV. `F` carries everything (the screen starts over from it), `f` what
 * changed since frame `n - 1`. `p` and `d` are the host's `performance.now()` and `Date.now()`.
 */
export interface TvFrame {
  t: 'f' | 'F';
  n: number;
  p: number;
  d: number;
  /** The objects that changed (a replica Patch). */
  x?: unknown;
  /** Calls to replay, in order: [target, method, args]. */
  k?: unknown[];
  /** The host re-rendered its TV. */
  ch?: 1;
  /** `F` only: ids from another epoch mean other objects (the host started over). */
  e?: string;
}

/** Host → second screen. */
export type HostToScreen =
  | { t: 'offer'; sdp: string }
  | { t: 'ice'; c: IceJson }
  | TvFrame
  /** A piece of a frame too big for one message: `s` is a slice of its JSON. */
  | { t: 'part'; n: number; i: number; of: number; s: string };

export type ServerToScreen =
  | HostToScreen
  | { t: 'host'; online: boolean }
  | { t: 'err'; code: 'no_room' | 'bad_request' | 'full' };

export interface IceServersResponse {
  iceServers: { urls: string | string[]; username?: string; credential?: string }[];
}

// ---------------------------------------------------------------------------
// HTTP API
// ---------------------------------------------------------------------------

export interface CreateRoomResponse {
  code: string;
  hostKey: string;
}

export interface RoomInfoResponse {
  exists: boolean;
}

/** WebSocket close codes used by the relay. */
export const CLOSE = {
  replaced: 4000,
  kicked: 4002,
  expired: 4004,
  noRoom: 4404,
  forbidden: 4403,
  /** A room already has MAX_SCREENS second screens. */
  full: 4409,
} as const;

// ---------------------------------------------------------------------------
// AI bot (POST /api/ai): the TV asks the worker, which holds the Claude API key.
// ---------------------------------------------------------------------------

export type AiTask =
  /** Write a silly sentence to start a chain. */
  | { task: 'write' }
  /** Draw a sentence (the answer comes back as strokes, drawn by the AI as SVG). */
  | { task: 'draw'; prompt: string }
  /**
   * Say in a few words what a drawing shows. `image` is the drawing as a small PNG/JPEG data: URL
   * for a vision model; the strokes are the fallback (read as SVG text) if that doesn't work.
   */
  | { task: 'describe'; strokes: Stroke[]; image?: string };

export type AiRequest = AiTask & { code: string; key: string };

export interface AiResponse {
  text?: string;
  strokes?: Stroke[];
  /** The SVG the AI drew (for debugging). */
  svg?: string;
  error?: string;
}

export interface AiStatusResponse {
  enabled: boolean;
}

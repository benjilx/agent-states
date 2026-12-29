export interface StateInfo { id: string; set: string; name: string; working: string; done: string | null; /** How many letters the two words share */ keep: number }
/** All 156 states, in order. */
export const states: StateInfo[];
/** The sets, each with the two colors it was first drawn in. */
export const sets: Record<string, { color: string; background: string; states: Record<string, unknown> }>;
export interface DrawOptions { mode?: 'working' | 'done' | 'cycle'; size?: number; x?: number; y?: number; color?: string; background?: string }
/** Draws one frame on your own canvas. `time` is in seconds. */
export function draw(ctx: CanvasRenderingContext2D, id: string, time: number, options?: DrawOptions): { done: boolean };
/** One icon with a clock you run. Every time is in seconds. */
export class Player {
  constructor(id: string, now?: number, done?: boolean);
  finish(now: number): void;
  restart(now: number): void;
  draw(ctx: CanvasRenderingContext2D, now: number, options?: Omit<DrawOptions, 'mode'> & { cycle?: boolean; calm?: boolean }): { done: boolean; rest: boolean };
}
/** The element behind <agent-state>. Null outside a browser. */
export const AgentState: (new () => HTMLElement & { finish(): void; restart(): void; refresh(): void }) | null;

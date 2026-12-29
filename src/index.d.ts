export interface StateInfo { id: string; set: string; name: string; working: string; done: string | null }
/** All 101 states, in order. */
export const states: StateInfo[];
/** The sets, each with the two colors it was first drawn in. */
export const sets: Record<string, { color: string; background: string; states: Record<string, unknown> }>;
export interface DrawOptions { mode?: 'working' | 'done' | 'cycle'; size?: number; x?: number; y?: number; color?: string; background?: string }
/** Draws one frame on your own canvas. `time` is in seconds. */
export function draw(ctx: CanvasRenderingContext2D, id: string, time: number, options?: DrawOptions): { done: boolean };
/** The element behind <agent-state>. Null outside a browser. */
export const AgentState: (new () => HTMLElement & { finish(): void; restart(): void; refresh(): void }) | null;

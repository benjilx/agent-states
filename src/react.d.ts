// Tells TypeScript about <agent-state> in React. Add this line once, in any .d.ts or .tsx file:
//   import type {} from 'agent-states/react';
import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { AgentState } from './index.js';

type Props = DetailedHTMLProps<HTMLAttributes<HTMLElement>, InstanceType<NonNullable<typeof AgentState>>> & {
  name?: string; size?: number | string; label?: boolean | ''; done?: boolean | ''; cycle?: boolean | ''; color?: string; background?: string; class?: string;
};
declare module 'react' {
  namespace JSX { interface IntrinsicElements { 'agent-state': Props } }
}
declare global {
  namespace JSX { interface IntrinsicElements { 'agent-state': Props } }
  interface HTMLElementTagNameMap { 'agent-state': InstanceType<NonNullable<typeof AgentState>> }
}

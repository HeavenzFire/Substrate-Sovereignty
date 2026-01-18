export interface LatticeNode {
  t: string; // ISO Timestamp
  data: string; // The content
  h: string; // Hash ID
}

export type WakeLockSentinel = {
  release: () => Promise<void>;
  released: boolean;
  type: 'screen';
  onrelease: ((this: WakeLockSentinel, ev: Event) => any) | null;
};

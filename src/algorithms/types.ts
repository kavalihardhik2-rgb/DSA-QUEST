// Pure step-generator types for Phase 3 algorithm visualizers.
export type Step<S> = {
  state: S;
  highlight: string[];
  codeLine: number;
  note: string;
};

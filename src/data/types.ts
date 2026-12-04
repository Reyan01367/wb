/** A single research finding. `stat` is optional; `source` maps to a Harvard in-text citation. */
export interface ResearchPoint {
  stat?: string;
  text: string;
  source: string;
}

export interface Execution {
  title: string;
  channel: string;
  description: string;
  /** The campaign line used on this output. */
  headline: string;
  /** Paths under /public. The first is the main visual; the rest are in-situ mock-ups. */
  images: string[];
  /** How the visuals were made, shown as a credit tag. */
  credit: string;
}

export interface Kpi {
  metric: string;
  target: string;
  method: string;
}

export interface AiLogEntry {
  tool: string;
  usage: string;
  link: string;
}

export interface Campaign {
  slug: string;
  index: string;
  brand: string;
  title: string;
  tagline: string;
  briefProject: string;
  sector: string;
  role: string;
  tools: string[];
  year: string;
  /** Key visual under /public, used on the work card and the case study header. */
  cover: string;
  summary: string;
  challenge: string;
  research: {
    market: ResearchPoint[];
    audience: ResearchPoint[];
    trend: ResearchPoint[];
  };
  insight: string;
  comB: {
    capability: string;
    opportunity: string;
    motivation: string;
    primary: 'capability' | 'opportunity' | 'motivation';
  };
  brief: {
    behaviour: string;
    audience: string;
    barrier: string;
    trigger: string;
    idea: string;
    action: string;
    measurement: string;
  };
  idea: {
    name: string;
    line: string;
    description: string[];
  };
  executions: Execution[];
  kpis: Kpi[];
  reflection: string[];
  references: string[];
  aiLog: AiLogEntry[];
}

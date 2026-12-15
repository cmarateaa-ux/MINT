export type RiskSignalStatus = "pass" | "warning" | "fail" | "unknown";

export interface TokenCandidate {
  chain: "solana";
  address: string;
  symbol?: string;
  name?: string;
  firstSeenAt: string;
}

export interface RiskSignal {
  category: "developer" | "liquidity" | "holders" | "volume" | "social";
  status: RiskSignalStatus;
  score: number | null;
  evidence: string[];
  observedAt: string;
}

export interface TokenAssessment {
  tokenAddress: string;
  score: number | null;
  qualificationThreshold: number;
  hardDisqualified: boolean;
  hardDisqualificationReasons: string[];
  signals: RiskSignal[];
  assessedAt: string;
}

export const RISK_WEIGHTS = {
  developer: 25,
  liquidity: 25,
  holders: 20,
  volume: 20,
  social: 10
} as const;

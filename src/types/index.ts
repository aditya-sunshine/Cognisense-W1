export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: 'none' | 'trial' | 'monthly' | '6-month' | 'annual';
  trialEndDate?: string;
  isExtensionConnected: boolean;
}

export interface MetricPoint {
  time: string;
  workload: number;
  stress: number;
  fatigue: number;
}

export interface InteractionMetric {
  typingSpeed: number; // words per minute approx
  typingFluidity: number; // consistency
  focusShiftFrequency: number; // task switching frequency
  inputPauses: number; // frequency of pausing
}

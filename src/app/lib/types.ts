export type Screen = 'welcome' | 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'result' | 'sitetype' | 'modules' | 'contact' | 'success';

export interface SiteModule {
  id: string;
  icon: string;
  name: string;
  desc: string;
  category: string;
}

export interface Answers {
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
}

export interface SolutionCard {
  name: string;
  price: string;
  hint: string;
  features: string[];
  bestFor: string;
  timeline: string;
}

export interface ResultData {
  title: string;
  description: string;
  cards: SolutionCard[];
}

export interface ParticleData {
  id: number;
  x: number;
  y: number;
  px: string;
  py: string;
}

export interface StarData {
  id: number;
  top: string;
  left: string;
  d: string;
  delay: string;
  op: string;
  sz: string;
  col: string;
  glow: number;
}

export interface ConfettiPiece {
  id: number;
  color: string;
  cx: string;
  cr: string;
  delay: string;
}

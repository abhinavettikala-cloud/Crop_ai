export function getPhCategory(ph: number): { label: string; color: string; description: string } {
  if (ph < 5.5) {
    return { label: 'Strongly Acidic', color: 'text-amber-400 bg-amber-400/10 border-amber-400/30', description: 'Requires agricultural lime application to reduce aluminum toxicity.' };
  } else if (ph < 6.5) {
    return { label: 'Slightly Acidic', color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30', description: 'Good for most crops; slight lime or bio-fertilizers recommended.' };
  } else if (ph <= 7.5) {
    return { label: 'Optimal / Neutral', color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30', description: 'Prime condition for maximum nutrient bioavailability.' };
  } else if (ph <= 8.5) {
    return { label: 'Slightly Alkaline', color: 'text-sky-400 bg-sky-400/10 border-sky-400/30', description: 'Sulfur or organic matter application recommended to improve micro-nutrients.' };
  } else {
    return { label: 'Strongly Alkaline / Sodic', color: 'text-purple-400 bg-purple-400/10 border-purple-400/30', description: 'Gypsum treatment required to flush excess sodium.' };
  }
}

export function getNpkLevel(value: number, type: 'N' | 'P' | 'K'): { level: string; color: string; percent: number } {
  // Thresholds in PPM
  const thresholds = {
    N: { low: 100, high: 250, max: 400 },
    P: { low: 20, high: 60, max: 100 },
    K: { low: 150, high: 300, max: 500 }
  };

  const t = thresholds[type];
  let percent = Math.min(100, Math.round((value / t.max) * 100));

  if (value < t.low) {
    return { level: 'Deficient', color: 'bg-rose-500 text-rose-300', percent };
  } else if (value <= t.high) {
    return { level: 'Optimal', color: 'bg-emerald-500 text-emerald-300', percent };
  } else {
    return { level: 'Abundant', color: 'bg-sky-500 text-sky-300', percent };
  }
}

export function getSuitabilityBadge(score: number): { label: string; bgClass: string; textClass: string } {
  if (score >= 85) {
    return { label: 'Highly Suitable', bgClass: 'bg-emerald-500/20 border-emerald-500/40', textClass: 'text-emerald-400' };
  } else if (score >= 70) {
    return { label: 'Moderately Suitable', bgClass: 'bg-blue-500/20 border-blue-500/40', textClass: 'text-blue-400' };
  } else if (score >= 55) {
    return { label: 'Conditional Suitability', bgClass: 'bg-amber-500/20 border-amber-500/40', textClass: 'text-amber-400' };
  } else {
    return { label: 'High Risk / Unfavorable', bgClass: 'bg-rose-500/20 border-rose-500/40', textClass: 'text-rose-400' };
  }
}

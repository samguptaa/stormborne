import clsx, { type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatStat(value: number, suffix = '') {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M${suffix}`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k${suffix}`;
  return `${value}${suffix}`;
}

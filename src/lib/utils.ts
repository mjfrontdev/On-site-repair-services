import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format number in Persian digits (۰-۹) */
export function toPersianNum(n: number | string): string {
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹'
  return String(n).replace(/\d/g, (d) => persianDigits[parseInt(d, 10)])
}

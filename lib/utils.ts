import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility to conditionally join class names with Tailwind-Merge support.
 *
 * @param inputs – strings, arrays or objects of class names
 * @returns merged, deduplicated class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

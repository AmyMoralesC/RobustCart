/** Upper-cases the first letter. Used for category labels, which come in lowercase. */
export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

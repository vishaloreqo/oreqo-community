/**
 * Combines class names into a single string
 * @param classes - Class names to combine
 * @returns Combined class name string
 */
export function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

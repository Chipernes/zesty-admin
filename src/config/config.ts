export function getConfigVar(varName: string): string {
  return import.meta.env[varName] || '';
}

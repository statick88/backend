export const DEFAULT_PORT = 3000;

export function resolvePort(port: string | undefined): string | number {
  return port ?? DEFAULT_PORT;
}

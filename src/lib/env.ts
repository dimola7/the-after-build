/**
 * Reads a required environment variable. Failing here, with the variable's
 * name, beats a confusing connection or login error later on.
 */
export function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing environment variable ${name}. See .env.example.`)
  }
  return value
}

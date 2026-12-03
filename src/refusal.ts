import { CliError } from "@wirecat/cli-base"

const REASONS: Readonly<Record<string, string>> = {
  billing_error: "the workspace's plan does not include it",
  quota_exceeded: "the workspace used up its quota for it",
  unauthorized: "the token lacks a scope or a permission it needs",
}

/** Attio answers 403 for a missing scope, a plan and a quota alike; only its code tells them apart. */
export const refusalOf = (status: number, answer: unknown, operation: { command: string }): CliError | undefined => {
  const code = (answer as { code?: unknown } | undefined)?.code
  if (status !== 403 || typeof code !== "string" || !Object.hasOwn(REASONS, code)) return undefined
  return new CliError("permission_error", `Attio denied ${operation.command}: ${REASONS[code]}`, {
    reason: "access.denied",
    status,
  })
}

import { expect, it } from "vitest"
import { runCli } from "./testing/harness.js"

const body = JSON.stringify({
  data: { transcript: [{ speech: "Hello", start_time: 0, end_time: 1, speaker: { name: "Synthetic" } }] },
})
const meeting = ["--meeting-id", "cb59ab17-ad15-460c-a126-0715617c0853"]

const refusedWith = (code: string) =>
  runCli(["personal", "api", "meetings-call-recordings-create", ...meeting, "--body", body, "--yes", "--json"], {
    service: {
      fetch: async () =>
        Response.json({ status_code: 403, type: "auth_error", code, message: "private text" }, { status: 403 }),
    },
  })

it.each([
  ["billing_error", "the workspace's plan does not include it"],
  ["quota_exceeded", "the workspace used up its quota for it"],
  ["unauthorized", "the token lacks a scope or a permission it needs"],
])("says why Attio refused with %s, never in Attio's words", async (code, why) => {
  const ran = await refusedWith(code)
  expect(ran.json()).toMatchObject({
    error: {
      code: "permission_error",
      message: `Attio denied meetings-call-recordings-create: ${why}`,
    },
  })
  expect(ran.err).not.toContain("private text")
})

it("keeps the shared refusal for a code it does not know", async () => {
  expect((await refusedWith("new_code")).json()).toMatchObject({
    error: { code: "permission_error", reason: "access.denied" },
  })
})

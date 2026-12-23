import { defineReasons } from "@wirecat/cli-base/standards"
import type { ManifestIdentity } from "@wirecat/cli-base/wcat/manifest"
import type { AppIdentity } from "@wirecat/cli-core"
import { VERSION } from "./version.js"

export const PACKAGE = "@wirecat/attio-cli"

export const IDENTITY: AppIdentity = {
  command: "attio",
  appName: "attio-cli",
  envPrefix: "WCATTIO",
  description: "Attio CRM: deals, people and companies for you and your AI agent",
  version: VERSION,
  issues: "https://github.com/WireCatLabs/attio-cli/issues/new",
  messenger: false,
  contentLanguages: ["en"],
  errors: {
    reasons: defineReasons([
      {
        reason: "crm.activity-invalid",
        code: "validation_error",
        message: "Attio does not keep a note or a task like that",
        details: [],
      },
    ]),
  },
}

// What `wcat` and WireCat Desktop show before the tool is installed. The bin passes it to wcatStart before anything
// else loads; src/wcat.ts adds the permission keys.
export const DESKTOP = {
  ...IDENTITY,
  docs: "https://github.com/WireCatLabs/attio-cli#readme",
  // The API description names app.attio.com for its OAuth sign-in, and `cli-dev lint` wants every host it names. No
  // request goes there: the CLI signs in with an access token against api.attio.com.
  hosts: ["api.attio.com", "app.attio.com"],
  tagline: "Attio deals, people and companies for your agent",
  syncs: "your deals and their clients",
  mcpPort: 8759,
  signIn: {
    gives: "Lets your agent read and change your Attio deals, people and companies and call the Attio API.",
    asks:
      "An access token: in Attio, Workspace settings → Developers → New access token, with read-write on records, " +
      "notes and tasks and read on object configuration and user management. Only an admin can make one. For read " +
      "only, give read scopes alone or turn writes off.",
    methods: [
      { id: "token", label: "Attio access token", words: ["{profile}", "session", "start", "--json"], stdin: true },
    ],
  },
} satisfies ManifestIdentity

export const SKILL = new URL("../skills/attio-cli/SKILL.md", import.meta.url)

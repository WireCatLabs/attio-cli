# Changelog

Notable changes to `@wirecat/attio-cli`. One section per version, newest first.

## 0.13.0 — 14.12.2026

### Changed — may break callers

- **A locked or unreachable keyring is its own error, never "not signed in"** (cli-core 3.22.0, cli-base 3.8.0). The
  command fails with `provider_unavailable` and reason `credentials.unreachable` (exit 12) and asks to unlock the
  keyring. It was `configuration_error` with `keyring.unreachable` (exit 3). Watch for: a script that matched the old
  reason or exit 3 must match the new ones.

### Fixed

- **A schedule keeps the credential storage it was made with.** `schedule command` saves
  `WIRECAT_CREDENTIAL_STORAGE` (from the variable or `--credential-storage`), so the timer's run uses the same store
  as the command that made it.

## 0.12.1 — 10.12.2026

### Fixed

- **The people of your own deals are your contacts, not strangers.** `sync` asks Attio which workspace member made
  the token and links that member to you in WireCat (cli-core 3.20.10). A member already joined to someone under
  another name is only proposed, and an app's own token links no one. For a shared or a service token,
  `config set crm.attio:<workspace>.owner-link off` turns it off (docs/usage.md, "Sync").
- **An Attio company's domain is its website**, so the company merges with the organization mail found at that
  domain. The domain went into the company's `url`, which is the CRM's own page and never read as a website. `url`
  is now the company's Attio page.
- **cli-core 3.20.10** (from 3.20.4): contacts never list the owner as a contact of their own, and the shared store
  moves to version 92, so every other WireCat CLI that opens it needs a version that speaks it (`<cli> upgrade`).

## 0.12.0 — 09.12.2026

### Changed — may break callers

- **`readonly` stops only a change of the service, in the terminal and over MCP alike** (cli-core 3.18 and 3.19). A
  change that stays on this computer, such as tags, notes or an export, now counts as a read and runs through the MCP
  read tool. The terminal checks the profile's levels before every command, as MCP does, so `deny` on a key now stops
  the command in a terminal too.
- **`mcp add` installs a profile that may write without `--allow-writes`** (cli-core 3.20). It says on stderr how many
  tools may write and how to turn writes off. `--allow-writes` is still accepted and does nothing.

### Fixed

- **Fewer "database is locked" waits in a store shared with other WireCat tools** (cli-core 3.20.3 and 3.20.4). Store
  writes hold the write lock for less time, and on a slow disk the write-ahead log is synced outside the lock.
- **`serve` no longer keeps one CPU core busy** (cli-core 3.19.2).
- Built on @wirecat/cli-core 3.20.4 and @wirecat/cli-base 3.5.0 (were 3.17.5 and 3.3.1).
- **The sign-in steps ask for a token that can write.** attio reads and writes by default, but the steps told you to
  make a token with read scopes only, so an agent could not change a deal even where attio allowed it. The token now
  gets `record_permission:read-write`, `note:read-write` and `task:read-write` with the two read scopes it had. To keep
  attio read only, run `attio config set writes off`, or give the token `:read` in place of each `:read-write`. See
  [installation](docs/installation.md#make-an-access-token-in-attio).

## 0.11.5 — 08.12.2026

### Added

- **Search by meaning embeds on the GPU, 3-5x faster where a GPU answers.** `embeddinggemma-gpu` is the default text
  model now. The first use downloads it (334 MB) and llama.cpp (46-89 MB). The store moves to it one part per sync,
  and search reads the earlier vectors until the move is done. A model chosen with `models set` never moves.
- **Write switches.** `attio config set writes off` stops attio's writes, `attio config set writes.all off` stops every
  WireCat tool's. A refused write names the line the owner runs to allow it.
- **`sync` makes what it saved findable by meaning**, within its time limit; `--embed` is no longer needed.
- **The MCP server runs calls side by side**: a search no longer waits behind a sync.
- **`mcp add hermes`** adds attio's MCP server to Hermes Agent.

### Fixed

- **attio and wcat no longer embed one shared store again and again.** wcat moves a shared store to the new default
  model and drops the old vectors. attio on the older core embedded them again, in a loop with wcat. attio also reads
  a store that newer WireCat tools have migrated.
- **`WCATTIO_TOKEN` no longer writes as the wrong account.** With several profiles on the computer, a write refuses
  the variable and names the profiles; reads go on.
- Built on @wirecat/cli-core 3.17.5 and @wirecat/cli-base 3.3.1 (were 3.12.10 and 3.2.5).

## 0.11.4 — 04.12.2026

### Added

- `activities create --text-file <path>` reads a comment's text from a file or stdin (`-`), so WireCat recording rules
  hand it over without the command line (cli-core 3.12.10).

## 0.11.3 — 04.12.2026

### Fixed

- **attio moves to cli-core 3.12.0 and cli-base 3.2.5.** A sync run by WireCat Desktop prints its progress, and the
  local store moves to version 89, which adds notifications. Every WireCat tool moves to this version together: a
  tool on an older cli-core cannot read a store a newer one has moved.

## 0.11.2 — 03.12.2026

### Added

- **`search all --quick`** finds words and word starts only, for typing as you go: no meaning, no typo fixes, and it
  writes nothing. Built on @wirecat/cli-core 3.6.0 and @wirecat/cli-base 3.1.4 (were 3.4.1 and 2.1.0).

### Fixed

- **Times show in your own time zone, with the offset**, such as `2026-01-15 00:30 +01:00`, not in UTC with no mark.
  A `--json` answer keeps every UTC field and adds `<field>_local` beside it, with the zone in `meta.timezone`. A
  `--compact` row prints the whole date with its year and offset. Built on @wirecat/cli-core 3.9.0 and
  @wirecat/cli-base 3.2.1 (were 3.6.0 and 3.1.4).
- **The first `--help` screen points agents to `attio skill show` first** and replaces the list of other WireCat tools
  with one `wcat search all` line and `wcat --help`.
- **A long API group's skill reference opens with a list of its commands**, so an agent finds the one it needs
  before it reads the whole page.
- **A search never writes to the local store**, so a store this CLI may not write is searched too. A command that
  writes indexes what it stored when it closes the store.
- **`session end` after `session start --credential-storage file` deletes `credentials.json`** when it held the last
  sign-in. It was left behind as `{}`. A file that still holds another profile's sign-in is kept.
- **The release checks keep passing after 2026-12-11.** cli-base 2.x's audit named shared differences due on
  2026-11-27, which cli-base 3.1.4 has reviewed.
- **The skill sends "find a deal by what its notes say" to `wcat search all`.** It said wcat matches CRM records by
  title only; wcat finds a deal by the words of its activities too, and by their meaning once
  `attio <profile> sync --embed` has built their vectors. `attio`'s own `search all` stays the fallback without wcat, and
  the CRM's custom fields are searched only by `attio`.
- **The skill sends every read of the synced CRM to `wcat` first.** An agent picks one skill by its description, and
  the old one claimed every Attio question for `attio`. The description now keeps `attio` for syncing, changing
  records, the API and setup, and sends "how does a deal stand, what is open, who is this client, what was said" to
  `wcat search all`, `wcat deals list` and `wcat deals context`. `attio`'s own search and reads stay the fallback
  without wcat.
- **The agent skill is a short core that sends searches to `wcat` first.** `SKILL.md` keeps what attio does, the
  profile rule, the usual read in six steps, the write boundaries and the mistakes agents made in tests; the detail
  moved to new `references/reading.md`, `writing.md` and `setup.md`. It says `wcat search all` searches the CRM
  together with mail, chats and notes, and that `attio`'s own `search all` is the one that finds deals by what their
  notes and tasks mean.
- **`attio --help` shows what you can do and where to start**, as the other CRM tools do: seven tasks and
  `attio work session start`.
- **`attio api` says why Attio refused a call.** Attio answers the same status for a missing scope, a plan and a used-up
  quota. The error now says which one it is.

## 0.11.1 — 30.11.2026

### Security

- **Search by meaning no longer lets ONNX Runtime report to Microsoft** (cli-core 3.4.1, was 3.2.0). Microsoft's ONNX
  Runtime runs the meaning models once a WireCat tool's `models download` placed them. Its usage telemetry is on by
  default: on Linux and macOS it kept a device id and an event queue in
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) and sent usage events to Microsoft. attio
  now turns it off before the runtime loads. A folder written before this release stays until you delete it. Measured
  before and after in
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.11.0 — 29.11.2026

### Fixed

- **AI agents get shorter answers from attio over MCP.** `attio_tools_search` returns at most 5 matches, with full
  arguments for the first 2 only; an exact name with `schema: true` gives a command's whole schema. Records an agent
  reads leave out empty fields. The terminal, `--json` and `--full` answers stay the same. Built on
  @wirecat/cli-core 3.2.0.
- **An agent that asks to add a note to a deal or a person finds `activities create`.** Attio keeps a comment as a
  note, and the command's help now says so in an example.

## 0.10.0 — 28.11.2026

### Added

- **WireCat Desktop reads attio's MCP port from attio itself.** The manifest (`attio --wcat-describe`) now names the
  MCP server's port, 8759.

### Fixed

- **attio's package is smaller: it no longer carries its own copy of cli-core.** Built on `@wirecat/cli-core` 3.0.0
  and `@wirecat/cli-base` 2.1.0. Needed for the WireCat store version 79 (`memo` became `wcat`).

## 0.9.0 — 27.11.2026

### Changed — may break callers

- **attio is built on cli-core 2.0.0.** After its first run the shared store is at version 78, and only tools on
  cli-core 2.0 open it: upgrade every WireCat CLI on this computer together. In the store, AI agents are now
  `agent:<id>` with type `agent` (before `bot:<id>` and `bot`), and sender bots are `bot:<id>` (before
  `sender-bot:<id>`). The migration keeps a rollback copy first.
- **`session status` and `session list` are cli-core's own commands now.** They work as before. The MCP snapshot
  `contracts/mcp-catalogue.json` no longer lists them as this CLI's own, and `attio --help` now lists `session list`.

## 0.8.0 — 25.11.2026

### Added

- **Meetings and what was said in their calls.** With the `activities` setting on, `sync` also copies your Attio
  meetings, with the transcripts of their finished call recordings, so `search all` finds a deal by a word said in a
  call and `deals show` lists its meetings. A meeting Attio linked to people and companies also goes on their deals.
  The token needs `meeting:read` and `call_recording:read`. Without `meeting:read` no meeting is copied, and notes and
  tasks deleted in Attio still leave the copy. A call is kept up to its first 20,000 characters
  ([usage](docs/usage.md#notes-and-tasks-on-a-deal), [installation](docs/installation.md)).

## 0.7.0 — 25.11.2026

### Changed — may break callers

- **attio is built on cli-core 1.0.0 and cli-base 1.0.0.** After its first run the store is at version 73, and only
  tools on cli-core 1.0 open it: upgrade every WireCat CLI on this computer together. The migration keeps a rollback
  copy, and refuses to run when it cannot write one (`store migrate --no-backup` migrates anyway).
- **`sync --rescan` no longer lets a sync mark most of a kind deleted.** It only lists everything again. When the
  guard holds a pass, `sync --allow-deletions <count>` lets it mark at most that many records deleted. The flag is
  for the owner in a terminal; the MCP server does not offer it.
- **A sync no longer marks records deleted when Attio could not list a whole kind.** The id pass is held until a
  full list comes back.
- **An MCP call that names a refused folder answers `permission_error`**, not `validation_error`.

### Fixed

- **The command reference's contents list names notes and tasks.** The `activities` commands were on the page but
  missing from the list at its top ([commands](docs/commands.md#attio-activities)).

## 0.6.0 — 25.11.2026

### Added

- **Add a note or a task to a deal, a person or a company.** `activities create comment` adds a note,
  `activities create task` a task with a title, a text and a deadline, and `activities close` marks a task done.
  Each asks first, as every change to Attio does. `activities list` lists the notes and tasks the copy holds, open
  tasks first. Adding them needs the token's `note:read-write` and `task:read-write` scopes
  ([usage](docs/usage.md#notes-and-tasks-on-a-deal)).

## 0.5.3 — 25.11.2026

### Fixed

- **The skill tells an agent to ask `search all` by meaning before it reads every note.** It finds deals by what their
  notes and tasks mean once `sync --embed` has built their vectors, and lists near-duplicate names and names typed in
  the other script after the exact ones (`match: corrected`). In the HubSpot agent test an agent read every note
  instead and took a near-duplicate name.

## 0.5.2 — 25.11.2026

### Fixed

- **A note or task deleted in Attio leaves the local copy at the next sync.** It stayed in `deals show` and in
  `search all` for good. Every sync reads all of Attio's notes and tasks, so one that is no longer listed is marked
  deleted. When a token may not read one of the two lists, nothing is removed. If a sync would remove most of them at
  once, it holds them and says so until `attio work sync --rescan`.

## 0.5.1 — 24.11.2026

### Fixed

- **`search all` and `deals list` find a Cyrillic name typed in Latin letters**, marked as a correction. An agent that
  searched a Russian company's name in Latin found nothing and answered wrong.

## 0.5.0 — 24.11.2026

### Added

- **`search all` finds a deal by the meaning of its notes and tasks**, in other words or another language, after
  `sync --embed` builds the vectors. Until then it searches by words and says so.
- **`search all` and `deals list` find a Latin name typed in Cyrillic** (`феррара` finds Ferrara), and a name one
  letter off a query word.

### Fixed

- **`people create` and `people update` no longer offer `--owner`.** A person in Attio has no owner, and the flag was
  refused twice before the write. The help lists only the flags Attio takes.

## 0.4.1 — 24.11.2026

### Fixed

- A won or lost deal's `closed_date` is the day it entered that stage in Attio. It was the day of the first sync that
  saw it closed, so a filter such as `closed:>=90d` counted every deal won before you installed `attio`.

## 0.4.0 — 24.11.2026

### Added

- **Notes and tasks in the copy.** With the `activities` setting on, `sync` also copies the notes and tasks on the
  deals, people and companies it keeps. `deals show` lists them, and `search all` finds a deal by the words of its
  notes. It is off until you turn it on, and the token needs `note:read` and `task:read`. Example:
  `attio work config set crm.attio:<workspace id>.activities on`. See
  [notes and tasks](docs/usage.md#notes-and-tasks-on-a-deal).

## 0.3.1 — 23.11.2026

### Fixed

- `organizations show` and `people show` give the record's Attio description among its fields, so an agent asked
  what a client does finds it.
- `people show` and `organizations show` take the `person:<id>` and `organization:<id>` a deal gives, from cli-core
  0.736.0. They answered `not_found` before.

## 0.3.0 — 23.11.2026

### Added

- **Deals and people are written to Attio, each change asking you first.** `deals create`, `update`, `move`, `close`
  and `delete`, and `people create` and `update`, send the change to Attio and store its answer, as the other WireCat
  CRM CLIs do. Each key asks at a terminal, and so does every `api` write. Without a terminal a write waits for
  `--yes`. Over MCP it goes ahead, so your MCP client is what asks. A write also checks the `api` key of the operation
  it sends, so `permissions.api readonly` stops it. `--email` and `--phone` replace the whole list. A deal's currency
  is the workspace's, and another one is refused. A new deal with no `--owner` is yours, as Attio needs an owner on
  every deal. Companies are not written here: an Attio company has no e-mail or phone attribute. Example:
  `attio work deals move deal:1 --stage "In Progress"`.
- **`account remove`.** It signs a profile out and, with `--delete-data`, removes its local copy, which it refuses
  while another profile here still reads that workspace. A second profile's `session start` to a workspace another
  profile holds is refused (`session.duplicate`).
- **`schedule`, as in the other WireCat CRM tools.** `attio work schedule command crm --every 1h -- sync` syncs every
  hour, and `schedule command crm-digest --at 08:00 -- changes list --format report` sends the morning CRM digest.

### Changed — may break callers

- **A CRM command on a profile that is not signed in answers `session.missing`**, as every other WireCat tool does. It
  answered `auth.missing`, which no other tool uses. A profile this computer does not know at all now answers
  `profile.unknown` (`not_found`), as cli-core turns a `session.missing` into for an unknown profile, and names the
  profiles there. The message still says how to sign in.

### Fixed

- `deals close <deal> won` finds the won stage by its name too, in a workspace where the stage's celebration is
  turned off.
- **The MCP server tells the agent about every kind of outside text it can see**: names of deals, pipelines, stages
  and workspace members, e-mail addresses, phone numbers and links, the notes, e-mails, comments and transcripts the
  `api` commands read, and what `search all` finds. It named only record names, attribute values and member names.
- **The skill says how signing in works**: only the owner signs in, never with the token as an argument, and which
  scopes the token needs.
- **The package description names deals** beside people and companies.

## 0.2.2 — 19.11.2026

### Fixed

- **The start page, installation, usage and troubleshooting pages say what `sync` reads**: every deal, then the
  people and companies they name. A person on no deal is found live with `people list`.
- **`people list` and `organizations list` say they take words**, since Attio's own search finds records by words. Their
  help no longer offers `field:value` conditions, and a condition on a field other than `name` is refused with that
  reason.
- **`people show Anna` finds Anna by name.** Attio refused a name in place of a record id, and `show` stopped there.

## 0.2.1 — 19.11.2026

### Fixed

- **The usage page, the roadmap and the command reference say what `sync` copies**: your deals and the people and
  companies they name. The command reference opens with what you find there and a list of its main sections.

## 0.2.0 — 19.11.2026

### Changed — may break callers

- **`attio <profile> sync` copies only the people and companies your deals name**, as bitrix24-cli does. Attio adds a
  person and a company for every address in your mail, and a full copy held thousands you never sell to. Every other
  one is still found by `people list` and `organizations list`, which read Attio live.

### Fixed

- **A workspace with Attio's Deals object turned off syncs**, and `sync` names that as a gap. It failed with
  `not_found` before.

## 0.1.0 — 18.11.2026

### Added

- Started from `@wirecat/cli-template` 0.28.0.
- Built from one file, `wirecat.config.ts`.
- **`attio <profile> sync` copies your Attio deals into WireCat's local store**, with their stage, owner, amount,
  company, people and the workspace's own attributes, and your people and companies. Attio cannot list what
  changed since a time, so each sync lists every record.
- **`attio <profile> deals`, `pipelines`, `changes`, `fields` and `search all` read the copy**, offline too. Attio's
  one deal pipeline is `Deals`: a stage Attio celebrates is won, one titled "Lost" is lost.
- **`attio <profile> people list|show` and `organizations list|show` read Attio live**, words searching names and
  emails.
- **`attio <profile> session start` signs in with an Attio access token** from stdin, checked against `GET /v2/self`.
- **`attio <profile> api` runs every operation of the Attio API**, each with its own flags, help and `--json`.
- **`attio <profile> users list|show` reads your workspace members live.**

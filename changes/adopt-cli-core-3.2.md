### Fixed

- **AI agents get shorter answers from attio over MCP.** `attio_tools_search` returns at most 5 matches, with full
  arguments for the first 2 only; an exact name with `schema: true` gives a command's whole schema. Records an agent
  reads leave out empty fields. The terminal, `--json` and `--full` answers stay the same. Built on
  @wirecat/cli-core 3.2.0.
- **An agent that asks to add a note to a deal or a person finds `activities create`.** Attio keeps a comment as a
  note, and the command's help now says so in an example.

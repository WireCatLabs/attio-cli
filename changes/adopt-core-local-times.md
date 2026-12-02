### Fixed

- **Times show in your own time zone, with the offset**, such as `2026-01-15 00:30 +01:00`, not in UTC with no mark.
  A `--json` answer keeps every UTC field and adds `<field>_local` beside it, with the zone in `meta.timezone`. A
  `--compact` row prints the whole date with its year and offset. Built on @wirecat/cli-core 3.9.0 and
  @wirecat/cli-base 3.2.1 (were 3.6.0 and 3.1.4).
- **The first `--help` screen points agents to `attio skill show` first** and replaces the list of other WireCat tools
  with one `wcat search all` line and `wcat --help`.
- **A long API group's skill reference opens with a list of its commands**, so an agent finds the one it needs
  before it reads the whole page.

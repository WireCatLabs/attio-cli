### Fixed

- **Times show in your own time zone, with the offset**, such as `2026-01-15 00:30 +01:00`, not in UTC with no mark.
  A `--json` answer keeps every UTC field and adds `<field>_local` beside it, with the zone in `meta.timezone`. A
  `--compact` row prints the whole date with its year and offset. From @wirecat/cli-core's local times.

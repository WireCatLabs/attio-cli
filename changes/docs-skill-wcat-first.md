### Fixed

- **The skill sends every read of the synced CRM to `wcat` first.** An agent picks one skill by its description, and
  the old one claimed every Attio question for `attio`. The description now keeps `attio` for syncing, changing
  records, the API and setup, and sends "how does a deal stand, what is open, who is this client, what was said" to
  `wcat search all`, `wcat deals list` and `wcat deals context`. `attio`'s own search and reads stay the fallback
  without wcat.

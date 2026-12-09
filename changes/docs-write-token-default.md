### Fixed

- **The sign-in steps ask for a token that can write.** attio reads and writes by default, but the steps told you to
  make a token with read scopes only, so an agent could not change a deal even where attio allowed it. The token now
  gets `record_permission:read-write`, `note:read-write` and `task:read-write` with the two read scopes it had. To keep
  attio read only, run `attio config set writes off`, or give the token `:read` in place of each `:read-write`. See
  [installation](../docs/installation.md#make-an-access-token-in-attio).

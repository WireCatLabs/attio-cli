### Fixed

- `activities create task` and `activities close` read the workspace's objects before they write, so a refused read no longer reports a task Attio has as failed.
- A sync in a workspace with Deals off, or with a token that may not read them, still copies the meetings instead of ending with `crm.activities-failed`.
- The CRM commands say why Attio refused, a missing scope, the plan or a quota, as `api` does.

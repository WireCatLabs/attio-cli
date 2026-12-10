### Fixed

- **The people of your own deals are your contacts, not strangers.** `sync` asks Attio which workspace member made
  the token and links that member to you in WireCat (cli-core 3.20.10). A member already joined to someone under
  another name is only proposed, and an app's own token links no one. For a shared or a service token,
  `config set crm.attio:<workspace>.owner-link off` turns it off (docs/usage.md, "Sync").

### Fixed

- **An Attio company's domain is its website**, so the company merges with the organization mail found at that
  domain. The domain went into the company's `url`, which is the CRM's own page and never read as a website. `url`
  is now the company's Attio page.
- **cli-core 3.20.9.** The shared store moves to version 92: every other WireCat CLI that opens it needs a version
  that speaks it (`<cli> upgrade`).

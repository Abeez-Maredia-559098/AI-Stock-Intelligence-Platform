# SEC collection for all imported stocks

Models & OSINT contains All-stock filing collection. It uses the free official
SEC submissions API. No SEC API key is required. Configure SEC_USER_AGENT in
backend/.env with an application name and a real contact email; placeholder
identities are rejected and the value is not printed.

## Running and resuming

With ENABLE_SEC_COLLECTION=true (default), the backend starts a due-stock pass
after startup and checks hourly. Every imported sp500_members ticker is included.
Successful and verified-empty stocks are refreshed after 24 hours. Failed stocks
retry after an hour; unresolved mappings retry after 24 hours. New constituents
are picked up automatically. Removed constituents retain their saved records.

- Collect / resume skips successful stocks still within their refresh interval.
- Retry failed / unresolved revisits failed, interrupted and unresolved stocks.
- Refresh all stocks checks every current constituent, reusing valid HTTP caches.
- Pause after current stock finishes the in-flight stock safely. The pause survives
  backend restarts until Collect / resume or another manual run is requested.

Progress is persisted after each stock in storage/sec-collector/progress.json.
Failed refreshes of previously collected stocks are labelled Refresh failed—saved
data available. First-time failures are separate; last successful collection times
and saved coverage remain visible. Older failed checkpoints with successful data
are automatically reclassified when read, without rewriting their filing history.
Shared DNS/network errors stop the pass after the affected stock and apply an
hour-long cooldown. Unattempted stocks keep their previous status. The next hourly
check resumes after cooldown; a manual resume cannot bypass an active cooldown.
A process lock prevents duplicate batch collectors. A restart retries the unfinished
stock; successfully fetched archive files are reused. Keep one backend instance.

CLI alternative, from backend: node scripts/syncSecAll.js. Add --retry or --refresh
for those modes. Use the dashboard when the backend is running; the CLI shares
the batch lock, but avoid independent manual SEC scripts during an active batch.

## Matching and history

The collector tries the SEC ticker map, then the exchange ticker map. Exact ticker
matches take precedence; punctuation-normalized matches support BRK.B/BRK-B.
Conflicting CIKs are rejected. Company submissions must confirm the expected CIK
and ticker. It does not guess an issuer from a similar company name.

For renamed or missing symbols, verify the legal issuer on EDGAR and add a reviewed
entry to storage/sec-collector/cik-overrides.json. The file is an object keyed by
stock symbol. Each entry requires cik (numeric digits), company (the SEC company
name), reason (why the mapping is correct), and source (verification URL). An
override's company name must match the downloaded SEC issuer name after punctuation
normalization. Do not map a subsidiary, parent or successor merely because its name
looks similar. Unresolved stocks remain Needs CIK review.

All historical JSON archives advertised by a company's submissions manifest are
fetched. Archive names must match its CIK. Accessions are deduplicated; conflicting
duplicates fail validation. The complete response is validated before an atomic
transaction replaces that stock's SEC ledger and daily aggregates. Failed fetches
or invalid archives leave earlier database data intact. Unexpected empty history
does not erase existing SEC data. No zero-filled missing dates are manufactured.

Tables: sec_filing_ledger retains accession, form, filing date, acceptance timestamp
when present, availability date and retrieval time. sec_issuer_mappings retains the
verified CIK, company, matching method and source URLs. sec_daily contains the
features consumed by Model B, including all filing counts plus 8-K/10-Q/10-K counts.
Other forms, such as 20-F and 6-K, contribute to total filings without being
misclassified as 10-K or 8-K.

The availability date is the later of filing date and UTC acceptance date when
available, with strictly prior-date alignment. Older archives may omit acceptance
times; that limitation is counted in results. Retrospective history is not a verified
point-in-time archive. Existing forecasts remain immutable; new SEC features affect
models when they are next trained. No accuracy improvement is implied by coverage.

## Caching and provider failures

Responses are cached on disk with URL, retrieval time and SHA-256 integrity:
ticker maps for 24 hours, recent submissions for six hours, archives for seven days.
Failed refreshes do not overwrite valid cache files. Stale cache is not silently
treated as a successful current fetch. Requests are serialized and spaced at least
400 ms apart within the collector process. Transient errors have bounded retries;
Short Retry-After delays are respected; delays longer than 60 seconds pause the
pass instead of retrying early. A 403 or exhausted 429 pauses the pass for at least
an hour (or the provider's longer delay) instead of bypassing its controls.

Official references:
- https://www.sec.gov/search-filings/edgar-application-programming-interfaces
- https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data

APIs: GET /api/osint/sec-collection/status; POST /api/osint/sec-collection/run
with mode resume/retry/refresh; POST /api/osint/sec-collection/pause.

Validation: node --test tests/secCollector.test.js tests/secCollection.test.js.
Fixtures cover mapping ambiguity, reviewed overrides, archive deduplication,
atomic failure preservation, disk-cache reuse, pacing, rate-limit retries,
checkpoint resume, persisted pause and provider cooldown.

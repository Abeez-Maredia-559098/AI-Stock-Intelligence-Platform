# Official S&P 500 company announcement directory

Compiled for the project's October 21, 2026 constituent snapshot: **500 companies / 503 ticker entries**. Multiple share classes share the same issuer's announcement source.

## Files

- **DIRECTORY.md**: the full readable list of company announcement pages and RSS/Atom links. Search for a ticker with Ctrl+F.
- **directory.json**: the same directory for use in the project, including CIKs, source URLs, feed titles, dates, checks, and failures.
- **verified_feeds.opml**: a deduplicated RSS-reader import file. It excludes feeds whose first returned entry is more than 180 days old or dated in the future.
- **constituents.json**: the 503-entry universe used to build this directory.
- **discovery.json**: search-discovered source candidates and reviewed announcement pages, retained for maintenance.
- **validate_sources.py**: the public-page and RSS validation utility.

## Validation results

- An official announcement/newsroom source is recorded for every ticker.
- RSS/Atom returned valid XML with entries for **240 ticker entries**.
- There are **261 distinct validated feed URLs**; **247** pass the import file's first-entry date filter.
- **14 feeds** have first entries older than 180 days. These remain visible with date labels in the directory and JSON but are excluded from the OPML file.
- **381** selected company source pages were reachable; **122** were blocked or unavailable to the automated checker. Search results and official navigation supplied the source links for those rows. The live-access column does not claim those pages were fetched successfully.

## Reading the results

These are company-issued sources, including financial releases and broader corporate news. Some companies publish a combined newsroom rather than a separate investor-only archive. Capital One's investor homepage itself lists its latest press releases.

Feed validation means valid RSS/Atom XML with entries, not guaranteed delivery speed or complete announcement coverage. A feed's first-entry date is a useful warning signal; it is not a measured ingestion delay, and a pinned or unsorted first item can be older than other entries. The directory records that distinction explicitly. Feeds with dates within 180 days still need ongoing freshness monitoring for production use.

“Not found” means no announcement feed was found during these checks. It does not prove that the company has no feed. “Blocked or unreachable” can reflect publisher bot protection, a network error, or an unavailable page; inspect the JSON `issues` field for the actual failure.

Some feeds were discovered in publisher links. Others were found by checking the standard RSS endpoint on the company's investor-site platform. Both must return valid XML with entries to be included. The `discovery_method` field distinguishes them.

This is a **source directory**, not a running collector or dashboard integration. Continue using SEC directly for company financial figures.

## Refreshing checks

Run from the project root, using the project's Python dependencies (requests and Beautiful Soup are used by the research utility):

```powershell
python research/official_announcements/validate_sources.py
python research/official_announcements/validate_sources.py --refresh-missing-rss
python research/official_announcements/validate_sources.py --retry-blocked
python research/official_announcements/validate_sources.py --tickers AAPL,MSFT,NVDA
```

The default command resumes incomplete work and regenerates the files. The other commands retry the specified subset. It keeps previously validated feeds when checking a new source page, so a full production freshness audit should fetch those feed URLs again. Updating the constituent universe is a separate step; this utility checks the saved snapshot.

Universe source: [S&P 500 company list](https://en.wikipedia.org/wiki/List_of_S%26P_500_companies). Announcement provenance is company-specific in the directory and discovery files.

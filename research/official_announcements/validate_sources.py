"""Check discovered company announcement pages and publisher-advertised RSS feeds.

Research utility only: does not change the dashboard or fetch market prices.
Run from the project root: python research/official_announcements/validate_sources.py
"""
from __future__ import annotations

import argparse
import concurrent.futures
import json
import re
import threading
from collections import Counter
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urljoin, urlparse
import xml.etree.ElementTree as ET

import requests
from bs4 import BeautifulSoup

HERE = Path(__file__).resolve().parent
LOCAL = threading.local()
ANNOUNCEMENTS = re.compile(r'press[\s_/-]*releases?|news[\s_/-]*releases?|financial[\s_/-]*(?:news|releases?)|investor[\s_/-]*news|newsroom|newscenter', re.I)
EXCLUDE = re.compile(r'sec[\s_/-]*filings?|presentations?|webcasts?|events?|calendar|stock[\s_/-]*(?:quote|price)|podcast|jobs|careers', re.I)


def fetch(url):
    if not hasattr(LOCAL, 'session'):
        LOCAL.session = requests.Session()
        LOCAL.session.headers.update({'User-Agent': 'Mozilla/5.0 (compatible; CompanyAnnouncementDirectory/1.0)', 'Accept': 'text/html,application/rss+xml,application/atom+xml,application/xml;q=0.9,*/*;q=0.5'})
    r = LOCAL.session.get(url, timeout=(5, 12))
    r.raise_for_status()
    if len(r.content) > 6_000_000:
        raise ValueError('Response exceeds research size limit')
    if 'html' in r.headers.get('Content-Type', '') or r.text.lstrip().lower().startswith(('<!doctype html', '<html')):
        sample = r.text[:10000].lower()
        if any(x in sample for x in ('just a moment...', 'verify you are human', 'access denied', 'enable javascript and cookies to continue')):
            raise ValueError('Automated access blocked by publisher')
    return r


def feed_data(r):
    root = ET.fromstring(r.content)
    local = lambda tag: tag.rsplit('}', 1)[-1].lower()
    if local(root.tag) not in ('rss', 'feed', 'rdf'):
        raise ValueError('Response is not RSS or Atom')
    channel = next((x for x in root if local(x.tag) == 'channel'), root)
    title = next((x.text or '' for x in channel if local(x.tag) == 'title'), '')
    if EXCLUDE.search(title) and not ANNOUNCEMENTS.search(title):
        raise ValueError('Feed contains events, SEC filings, or other non-announcement content')
    items = [x for x in root.iter() if local(x.tag) in ('item', 'entry')]
    if not items:
        raise ValueError('Feed has no entries; cannot confirm usable announcement content')
    dates = [x.text for x in items[0] if local(x.tag) in ('pubdate', 'published', 'updated')]
    return {'url': r.url, 'title': title, 'entry_count': len(items), 'first_entry_date_raw': dates[0] if dates else None, 'validation': 'xml_valid_with_entries'}


def page_links(r):
    soup = BeautifulSoup(r.content, 'html.parser')
    links = []
    for node in soup.find_all(['a', 'link'], href=True):
        url = urljoin(r.url, node['href']).split('#')[0]
        if urlparse(url).scheme not in ('http', 'https'):
            continue
        label = ' '.join(filter(None, [node.get_text(' ', strip=True), node.get('title'), node.get('aria-label'), node.get('type')]))
        links.append((url, label))
    return soup.title.get_text(' ', strip=True) if soup.title else '', links


def is_feed_link(url, label):
    s = url + ' ' + label
    if EXCLUDE.search(s) and not ANNOUNCEMENTS.search(label):
        return False
    return bool(re.search(r'rss|atom|\.xml(?:\?|$)|/feed(?:/|\?|$)', s, re.I))


def is_archive(url, label):
    if re.search(r'/rss(?:/|[-.?]|$)|\.xml(?:\?|$)|/feed(?:/|\?|$)|format=rss|rsspage=|pagetemplate=rss|/tools/', url, re.I) or re.search(r'RSS|Atom', label, re.I):
        return False
    if EXCLUDE.search(label) or re.search(r'\.pdf|static-files|news-details|release-details|/detail/|/\d{4}/', url, re.I):
        return False
    return bool(ANNOUNCEMENTS.search(url + ' ' + label) or re.search(r'/news(?:/|\.aspx|$)', url, re.I) or re.fullmatch(r'(?:latest\s+)?news', label.strip(), re.I))


def check(entry):
    result = {k: entry[k] for k in ('ticker', 'company', 'cik')}
    result.update({'official_source_url': entry['selected_url'], 'press_releases_url': None, 'rss_feeds': [], 'rss_status': 'not_found_in_checked_pages', 'page_status': 'not_checked', 'checked_at_utc': datetime.now(timezone.utc).isoformat(), 'evidence': [], 'issues': []})
    if is_archive(entry['selected_url'], ''):
        result['press_releases_url'] = entry['selected_url']
    queue = [entry['selected_url']]
    visited = set()
    feed_queue = []
    for _ in range(4):
        if not queue:
            break
        url = queue.pop(0)
        if url in visited:
            continue
        visited.add(url)
        try:
            r = fetch(url)
            try:
                feed = feed_data(r)
            except (ET.ParseError, ValueError):
                feed = None
            if feed:
                result['rss_feeds'].append({**feed, 'advertised_on': entry['selected_url']})
                continue
            title, links = page_links(r)
            # Q4 investor sites commonly expose a standard news RSS endpoint even
            # when their JavaScript-rendered navigation omits it from the HTML.
            # Treat this as a candidate only; XML and entries must still validate.
            if 'q4' in r.text.lower() and not feed_queue:
                origin = urlparse(r.url)
                feed_queue.append((f'{origin.scheme}://{origin.netloc}/rss/pressrelease.aspx', 'platform endpoint candidate; validated against publisher response'))
            if not result['evidence']:
                result['official_source_url'] = r.url
                result['page_status'] = 'reachable'
            result['evidence'].append({'url': r.url, 'title': title})
            if is_archive(r.url, title):
                result['press_releases_url'] = r.url
            archives = []
            helpers = []
            for href, label in links:
                if is_feed_link(href, label):
                    if re.search(r'/rss(?:-feeds)?/?(?:default\.aspx)?$|rss-feeds|/rss/default\.aspx', href, re.I) and not re.search(r'\.xml|\.rss|rsspage=|format=rss', href, re.I):
                        helpers.append(href)
                    else:
                        feed_queue.append((href, r.url))
                if is_archive(href, label):
                    archives.append(href)
            if result['press_releases_url'] is None and archives:
                # A publisher's own navigation supplies the archive URL even if a later request is blocked.
                result['press_releases_url'] = archives[0]
                queue.extend(archives[:1])
            queue.extend(helpers[:1])
        except (requests.RequestException, ValueError) as exc:
            result['issues'].append({'url': url, 'error': str(exc)[:250]})
            if not result['evidence']:
                result['page_status'] = 'blocked_or_unreachable'
                # Try a second search-discovered URL on the same publisher host.
                host = urlparse(entry['selected_url']).hostname
                for candidate in entry.get('candidates', []):
                    href = candidate['url']
                    if urlparse(href).hostname == host and href not in visited:
                        queue.append(href)
                        break
    seen = {x['url'] for x in result['rss_feeds']}
    for href, advertised_on in feed_queue:
        if href in seen or len(seen) >= 4:
            continue
        seen.add(href)
        try:
            result['rss_feeds'].append({**feed_data(fetch(href)), 'advertised_on': advertised_on})
        except (requests.RequestException, ValueError, ET.ParseError) as exc:
            result['issues'].append({'url': href, 'error': str(exc)[:250]})
    if result['rss_feeds']:
        result['rss_status'] = 'verified_xml'
    elif not result['evidence']:
        result['rss_status'] = 'unverified_due_to_access_failure'
    result['press_releases_status'] = 'publisher_page_or_navigation' if result['press_releases_url'] else 'source_requires_manual_navigation'
    return result


def write_outputs(results, total):
    seeds = {e['ticker']: e for e in json.loads((HERE / 'discovery.json').read_text(encoding='utf-8'))['entries']}
    for e in results:
        source = seeds[e['ticker']]
        archive = e['press_releases_url']
        if archive and (re.search(r'/rss(?:/|[-.?]|$)|\.xml(?:\?|$)|/feed(?:/|\?|$)|feedburner|/tools/', archive, re.I)):
            e['press_releases_url'] = None
        if not e['press_releases_url']:
            selected_host = urlparse(source['selected_url']).hostname
            candidates = [source['selected_url']] + [p['url'] for p in source.get('candidates', []) if urlparse(p['url']).hostname == selected_host]
            e['press_releases_url'] = next((u for u in candidates if is_archive(u, '')), None)
            if e['press_releases_url']:
                e['press_releases_status'] = 'search_discovered_archive; see page_status for live accessibility'
        if source.get('reviewed_announcement_url'):
            e['press_releases_url'] = source['reviewed_announcement_url']
            e['press_releases_status'] = 'reviewed_search_result_or_official_navigation; see page_status for live accessibility'
        for feed in e['rss_feeds']:
            inferred = feed.get('discovery_method') == 'platform_endpoint_validated' or (feed.get('advertised_on') or '').startswith('platform endpoint')
            feed['discovery_method'] = 'platform_endpoint_validated' if inferred else 'publisher_link'
            if inferred:
                feed['advertised_on'] = None
            raw_date = feed.get('first_entry_date_raw')
            published = None
            if raw_date:
                try:
                    published = parsedate_to_datetime(raw_date)
                except (ValueError, TypeError):
                    try:
                        published = datetime.fromisoformat(raw_date.replace('Z', '+00:00'))
                    except (ValueError, TypeError):
                        pass
            if published is not None:
                if published.tzinfo is None:
                    published = published.replace(tzinfo=timezone.utc)
                days = (datetime.now(timezone.utc) - published).total_seconds() / 86400
                feed['first_entry_published_at_utc'] = published.astimezone(timezone.utc).isoformat()
                feed['first_entry_age_days'] = round(days, 1)
                feed['freshness'] = 'future_date' if days < -1 else ('older_than_180_days' if days > 180 else 'within_180_days')
            else:
                feed['freshness'] = 'date_unknown'
    results = sorted(results, key=lambda e: e['company'].casefold())
    payload = {'as_of': '2026-10-21', 'constituent_source': 'https://en.wikipedia.org/wiki/List_of_S%26P_500_companies', 'universe_ticker_count': total, 'completed_ticker_count': len(results), 'notes': ['Directory of announcement sources, not an integrated news collector.', 'RSS absence means not found in the checked pages, not proof that no feed exists.', 'Valid XML does not guarantee feed freshness, complete coverage, or uninterrupted availability.', 'Official source identity was reviewed from public company search results; reachability and feed syntax are separate checks.', 'Multiple share classes can use the same company announcement source.'], 'entries': results}
    (HERE / 'directory.json').write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding='utf-8')
    counts = Counter(e['rss_status'] for e in results)
    lines = ['# S&P 500 official company announcement sources', '', 'Constituent snapshot: October 21, 2026. [Universe source](https://en.wikipedia.org/wiki/List_of_S%26P_500_companies).', '', f'{len(results)} of {total} ticker entries checked. {counts["verified_xml"]} ticker entries have an RSS/Atom feed that returned valid XML with entries.', '', '“Not found” means not found in the pages checked. “Access blocked” means the publisher blocked the request or the site was unavailable. Neither means the company has no feed. RSS feeds can contain general company announcements as well as financial releases; freshness is recorded in the JSON and should be monitored.', '', 'The announcement page is taken from the company page or its navigation. Rows marked “Navigate from source” need a manual follow-up. This directory is separate from the dashboard; it does not replace SEC financial data.', '', '| Ticker | Company | Official announcement page | RSS / Atom | Page check |', '|---|---|---|---|---|']
    for e in results:
        page = e['press_releases_url'] or e['official_source_url']
        page_label = 'Press releases / newsroom' if e['press_releases_url'] else 'Navigate from source'
        feeds = '<br>'.join(f'[Feed {i+1}]({x["url"]})' + (' (old first entry)' if x.get('freshness') == 'older_than_180_days' else (' (date unknown)' if x.get('freshness') == 'date_unknown' else (' (future date)' if x.get('freshness') == 'future_date' else ''))) for i, x in enumerate(e['rss_feeds'])) or ('Access blocked' if e['rss_status'] == 'unverified_due_to_access_failure' else 'Not found')
        company = e['company'].replace('|', '/')
        lines.append(f'| {e["ticker"]} | {company} | [{page_label}]({page}) | {feeds} | {e["page_status"].replace("_", " ")} |')
    (HERE / 'DIRECTORY.md').write_text('\n'.join(lines) + '\n', encoding='utf-8')
    opml = ET.Element('opml', version='2.0')
    head = ET.SubElement(opml, 'head')
    ET.SubElement(head, 'title').text = 'S&P 500 official company announcement feeds'
    body = ET.SubElement(opml, 'body')
    unique_feeds = set()
    for e in results:
        for feed in e['rss_feeds']:
            if feed.get('freshness') in ('older_than_180_days', 'future_date'):
                continue
            if feed['url'] in unique_feeds:
                continue
            unique_feeds.add(feed['url'])
            ET.SubElement(body, 'outline', text=f'{e["ticker"]} - {feed["title"]}', title=feed['title'], type='rss', xmlUrl=feed['url'], htmlUrl=e['press_releases_url'] or e['official_source_url'])
    ET.indent(opml)
    ET.ElementTree(opml).write(HERE / 'verified_feeds.opml', encoding='utf-8', xml_declaration=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--workers', type=int, default=12)
    parser.add_argument('--retry-blocked', action='store_true')
    parser.add_argument('--refresh-missing-rss', action='store_true')
    parser.add_argument('--tickers', default='', help='Comma-separated tickers to check again')
    args = parser.parse_args()
    entries = json.loads((HERE / 'discovery.json').read_text(encoding='utf-8'))['entries']
    previous = json.loads((HERE / 'directory.json').read_text(encoding='utf-8'))['entries'] if (HERE / 'directory.json').exists() else []
    prior = {e['ticker']: e for e in previous}
    force = set(args.tickers.split(','))
    done = {e['ticker']: e for e in previous if e['ticker'] not in force and (not args.retry_blocked or e['page_status'] == 'reachable') and (not args.refresh_missing_rss or e['page_status'] != 'reachable' or e['rss_feeds'])}
    todo = [e for e in entries if e['ticker'] not in done]
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        futures = {pool.submit(check, e): e for e in todo}
        for future in concurrent.futures.as_completed(futures):
            r = future.result()
            # Keep feeds verified earlier in this same directory run when the
            # new announcement archive is hosted separately from the old IR site.
            old_feeds = prior.get(r['ticker'], {}).get('rss_feeds', [])
            found = {f['url'] for f in r['rss_feeds']}
            r['rss_feeds'].extend(f for f in old_feeds if f['url'] not in found)
            if r['rss_feeds']:
                r['rss_status'] = 'verified_xml'
            done[r['ticker']] = r
            if len(done) % 10 == 0 or len(done) == len(entries):
                write_outputs(list(done.values()), len(entries))
                print(f'{len(done)}/{len(entries)} checked; {sum(bool(x["rss_feeds"]) for x in done.values())} ticker entries with RSS', flush=True)
    write_outputs(list(done.values()), len(entries))


if __name__ == '__main__':
    main()

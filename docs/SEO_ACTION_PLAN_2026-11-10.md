# EasyTowing SEO audit and next actions

Audited November 10, 2026. Website: https://easytowing.ca/. Market: Winnipeg. Google Analytics/Ads tags and consent prompts remain disabled at the owner's request.

## Assessment

The site has a sound technical foundation. No site-wide crawl/indexing block was found in the public checks. That makes pages eligible for consideration; it does not prove that Google has indexed them or will rank them prominently.

| Check | Observed result |
| --- | --- |
| Public pages | 20 URLs returned HTTP 200, including 18 approved indexable pages |
| HTTP / www / former GitHub URL | Permanent redirects to the HTTPS apex domain |
| Robots | Allows public crawling and points to the live sitemap |
| Sitemap | 18 approved canonical HTTPS URLs; retired tire-repair route excluded |
| Titles, H1 and descriptions | Unique title/description and one H1 on each audited page |
| Canonicals and structured data | Consistent domain; Organization, service and breadcrumb data present where applicable |
| Missing pages | Deliberately nonexistent URL and retired service return 404 |
| Contact information | Consistent 431-451-5110 and infoeasytowing@gmail.com |
| Google tracking | Disabled; not required for crawlability |
| Search Console | Owner unsure; account status and Google-selected canonicals not accessible in this audit |
| Public visibility probe | No current EasyTowing site pages returned for the checked exact-domain/site queries; this is not an exhaustive Google index or rank report |
| Verification evidence | No Google verification meta tag or apex TXT record found; file verification or delegated access may still exist |

The web research tool could not retrieve this domain, but direct HTTP requests and the project crawler successfully audited it. Browser account integration was unavailable, so no claim is made about Search Console ownership, manual actions, Googlebot crawl history, indexing reasons, backlinks or query positions.

## Improvements implemented

- Fixed the homepage title's missing brand. Next.js does not apply a root layout title template to the page in the same segment; the homepage now gets an explicit branded title.
- Added unique, Winnipeg-specific search descriptions for all ten services. Battery boost/jump start and car lockout titles now identify the actual vehicle-service intent more clearly; flat-tire assessment and spare-wheel installation retain distinct scopes.
- Added accurate homepage `WebSite` site-name data and an existing brand-logo URL to Organization data. These are search-appearance signals, not a ranking guarantee or review-star scheme.
- Clarified the services-hub H1 and separated words around service-heading line breaks.
- Corrected gallery `sizes` to match the actual two-/three-column layout. The old mobile value claimed a full-width image while the thumbnail occupied half the screen. Existing image files/URLs are reused; photos are not regenerated.
- Fixed visible-label/accessibility-name mismatches on the rating link and footer WhatsApp link.

No new locality pages, invented prices/reviews, unsupported availability claims, fake addresses or tracking scripts were added.

## Mobile lab measurements

Lighthouse 12.8.2 against the public site, default simulated mobile profile. These are laboratory observations, not real-user p75 Core Web Vitals or a Google ranking score.

| Page / baseline | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, isolated baseline | 98 | 100 | 100 | 100 | 2.3 s | 10 ms | 0 | 735,619 bytes |
| Battery-boost page, initial sample | 100 | 100 | 100 | 100 | 1.9 s | 10 ms | 0 | 305,613 bytes |
| Homepage, post-optimisation public sample | 97 | 100 | 100 | 100 | 2.5 s | 20 ms | 0 | 563,140 bytes |

The initial homepage diagnostic estimated 242 KiB of responsive-image over-delivery across six thumbnails. At 412px / 1.75× density, corrected sizes select 480w instead of 768w variants: **321,124 → 148,274 source bytes, a 53.8% reduction** across those six images. The public Lighthouse transfer total fell **23.4%**, with its image-sizing savings estimate reduced to 28 KiB. Lab timing varies; no causal speed or ranking improvement is inferred from the one-point score difference. A separate 2×-density browser check verifies suitable source selection. A Lighthouse SEO score of 100 means its limited automated checks passed; it does not measure indexed coverage, authority or competitive rankings. Post-publication checks are also recorded in `QA_REPORT.md` / `SEO_AUDIT.md`.

GitHub Pages currently serves assets with a 10-minute cache lifetime. Longer custom cache headers are a hosting/CDN decision, not a fix available in this static repository; no hosting migration is justified solely by this audit. Lighthouse also reports some framework JS/CSS savings. With the measured low blocking time and stable layout, these are lower priority than indexing evidence and relevant content.

## Next actions, in priority order

1. **Confirm Search Console access and indexing.** Open [Search Console](https://search.google.com/search-console/). Select `easytowing.ca` if it already exists. Otherwise add a Domain property and copy Google's TXT record into the domain provider's DNS zone alongside the existing GitHub Pages records. Verify with the business owner's Google account. This method needs no analytics code or visitor consent banner. For an HTTPS URL-prefix property instead, the repository supports an HTML verification token through `GOOGLE_SITE_VERIFICATION`.
2. **Submit and inspect.** Submit `https://easytowing.ca/sitemap.xml`. Inspect the homepage, `/services/local-towing/` and `/services/battery-boost/`. Record the indexed status, last crawl, Google-selected canonical and any exclusion reason. Request indexing for these priority URLs after the live test passes. Repeated submissions do not force faster indexing. Check Manual Actions and Security Issues rather than assuming they are clear.
3. **Build genuine local evidence.** Keep brand, phone, email, service area and dispatch role consistent wherever the business appears. Obtain relevant references from real service partners and legitimate local organisations where appropriate. Publish only genuine customer feedback with permission and support the displayed rating; this audit does not independently authenticate the existing owner-supplied review data. Keep illustrative vehicles clearly distinguished from actual owned fleet evidence.
4. **Use search data to improve useful pages.** Review Winnipeg/Canada queries and landing pages in Search Console. Prioritise the services producing qualified calls and completed jobs. Add short, service-specific answers only when they resolve real questions. Avoid bulk neighbourhood pages, repeated keyword variants and unrelated articles. Business Profile eligibility must be established for the actual operating model before creating a listing; no lead-generation listing or invented location is recommended.
5. **Review results.** Compare weekly clicks, impressions, queries and indexed URLs, allowing for low sample sizes and seasonality. Use field Core Web Vitals when enough data exists. Track call/job outcomes through the operational process without re-enabling website analytics unless the owner requests it.

There is no evidence here for a promised first-place position, a guaranteed timeline, a backlink count or a competitor market share. Ranking work should follow actual indexing/query evidence rather than more keyword repetition.

## Official references

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Search Console ownership verification](https://support.google.com/webmasters/answer/9008080)
- [URL Inspection](https://support.google.com/webmasters/answer/9012289)
- [Recrawling and sitemap submission](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Site-name structured data](https://developers.google.com/search/docs/appearance/site-names)
- [Title links](https://developers.google.com/search/docs/appearance/title-link) and [search snippets](https://developers.google.com/search/docs/appearance/snippet)
- [Page experience](https://developers.google.com/search/docs/appearance/page-experience)

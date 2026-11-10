# Production release status

Updated October 24, 2026 from the owner's confirmations and publication instruction.

- [x] Legal business name: **EasyTowing**; advertised brand: **easytowing**.
- [x] Real Canadian number: **431-451-5110**. Owner later supplied infoeasytowing@gmail.com for public email contact; it is used in mail links, contact information and Organization schema.
- [x] Owner confirmed 24/7 call answering and partner dispatch.
- [x] Owner confirmed every advertised service throughout Winnipeg, including heavy duty towing, motorcycles and winch outs.
- [x] Owner confirmed the 25-minute estimate is supported by actual dispatch records. Copy explains that traffic, weather, safe access and available operators affect actual arrival.
- [x] Owner confirmed the independent-provider role, partner credentials, provincial requirements, rates/consent, privacy and legal text approvals.
- [x] Quoting copy uses CAD and explains taxes, possible additional fees and consent; no invented prices or certificate numbers.
- [x] Three actual customer quotes were supplied by the owner. Rating and feedback are visibly described as supplied by EasyTowing. No invented reviewer identity, dates, platform affiliation or total count.
- [x] Public project/draft wording and the How it works section removed. Essential role, safety, privacy and quotation information remains.
- [x] Production validator passes. GitHub Pages has a guarded production export, base-path-correct canonicals, approved schema and eighteen sitemap URLs.
- [x] Homepage and static request page include the owner-requested Formspree enquiry form. The separate server callback API and optional analytics stay disabled unless separately configured.

These checkmarks record owner attestations and implementation checks; the software does not provide a legal determination. Keep underlying operating/partner documents outside the public repository. The original `winnipeg-bridgwater` pilot key is historical; current advertised coverage is Winnipeg.

## Formspree / WhatsApp addition — October 25, 2026

- [x] Owner supplied Formspree endpoint `https://formspree.io/f/xkjjownd` and requested name, phone, address/location, email, service and message fields.
- [x] Formspree processing and US transfers disclosed beside Send and on the privacy page. No GPS permission, payment fields or browser storage of entries.
- [x] Native POST fallback, pending state, acknowledged-success feedback, error recovery and hosted challenge handoff implemented. Server-side spam handling is provided by Formspree.
- [x] Footer WhatsApp uses the configured business number, with an editable greeting. The visitor sends the message.
- [ ] Owner operational check: confirm Formspree inbox notifications, active account/quota, allowed domain and appropriate submission retention/access settings in the dashboard; verify one actual enquiry reaches the intended inbox. This cannot be established by mocked UI tests.
- [ ] Owner operational check: confirm the business number is active on WhatsApp and monitored. The website does not verify WhatsApp account ownership or message delivery.

## Release checks

```powershell
npm.cmd run check:launch
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
$env:GITHUB_PAGES_BASE_PATH = '' # easytowing.ca custom domain
$env:GITHUB_PAGES_PRODUCTION = '1'
npm.cmd run build:pages
npm.cmd run test:pages
```

The GitHub workflow uses `PRODUCTION_SITE=true` and optionally `CANONICAL_DOMAIN` repository variables. The canonical origin is `https://easytowing.ca`; its Pages base path is empty. Default local/preview builds remain noindex.

## Ongoing verification

- [ ] November 10: confirm Search Console ownership, submit the 18-URL sitemap and inspect priority pages. No public verification token was found; account/file-verification status is unknown. Follow the [SEO action plan](docs/SEO_ACTION_PLAN_2026-11-10.md); analytics is not required.

- [ ] Submit the sitemap and inspect actual indexing in the owner's Google Search Console account. Do not claim that enabling indexing guarantees inclusion or rankings.
- [ ] Test carrier dialer/call-centre handling, real phones, screen readers and zoom.
- [ ] Measure field Core Web Vitals and continue tracking qualified calls and completed jobs, rather than counting taps as bookings.
- [ ] Update hours, coverage, arrival estimates, reviews, rates and partner information when the underlying facts change.
- [ ] If switching to Ontario, separately verify the applicable operating, certification, consent, rate and restricted-highway requirements before advertising there.

## Optional measurement - November 3, 2026

- [x] Owner requested GA4 and Google Ads tracking through `CHANGES.md`; separate visitor opt-ins, phone micro-events, confirmed-delivery form events and configuration-aware privacy copy are implemented.
- [x] Owner supplied a GA4 Measurement ID, then asked to skip Google tracking. Removed its deployment variable and disabled analytics approval; no consent prompt is shown.
- [x] Google Ads measurement remains disabled. No Google IDs or conversion labels are required while tracking is deferred. A new owner instruction is needed before reactivation.
- [ ] Add Search Console verification token if needed, submit `https://easytowing.ca/sitemap.xml` and inspect actual indexing. Rankings cannot be guaranteed.

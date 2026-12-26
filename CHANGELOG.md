# Changelog

All notable changes to this project are documented in this file.

## [1.1.3] - 2026-12-26

### Changed

- **The Breaking News dashboard shows only the tickers**, across the whole screen. The latest alert, the switch and the buttons are gone from it. A Breaking News dashboard made by 1.1.2 is updated by itself, unless you've edited it.
- **Every ticker shows on the Breaking News dashboard**, on phones and iPads too. The 10% (phones and tablets) and 50% (computers) limits now apply only to HATickerSec cards on your other dashboards.

## [1.1.2] - 2026-12-26

### Changed

- **The tickers show only on dashboards.** Nothing is laid over Home Assistant any more: the tickers appear on the **Breaking News** dashboard and in any HATickerSec card, and Home Assistant's own pages and menus are left alone. Alert pop-ups and chimes still work on every screen.
- **Phones and tablets are found automatically.** iPhones, iPads (also in desktop mode), Android and the Home Assistant app use up to 10% of the screen by default, and the tickers scroll inside the card. Computers use up to 50%. Both are sliders under **Display**.

### Added

- **Breaking News dashboard.** Setup, or updating from an older version, adds a **Breaking News** dashboard to the sidebar with the tickers, the latest alert, the on/off switch, the headline count and **Refresh now**. It's made once, the first time an administrator opens Home Assistant, and isn't put back if you delete it.
- **Open the Breaking News dashboard**, a quick action on the **Status** page.

### Removed

- The **I use Home Assistant on phones or tablets** switch, now done automatically.
- The **Hide docked tickers** switch (`switch.hatickersec_hide_docked_tickers`) and the **Keep docked tickers on top**, **Click-through** and **Show docked tickers on this device** options, which only applied to the overlay.

## [1.1.1] - 2026-12-26

### Added

- **I use Home Assistant on phones or tablets**, a switch on the setup screen and under **Display**. On, which is the default for new installs, the tickers use up to 10% of the screen. Off, up to 50%. The slider can still be moved afterwards. If you already have HATickerSec, your current size stays as it is.

### Fixed

- **Pages missing from Home Assistant's left menu on phones and tablets.** The room for the tickers was taken off the menu twice, so with several tickers the list of pages shrank to almost nothing. It is now taken off once.

## [1.1.0] - 2026-12-11

Everything new in the TickerSec PC app up to version 2.8.10, in Home Assistant.

### Added

- **Weather alerts:** official National Weather Service alerts for the states you pick (all 50 states, DC, Puerto Rico and the territories) in one ⚠️ Weather Alerts ticker. **Warnings only** (on by default) leaves out watches and advisories.
- **Local TV:** about 400 local TV news stations. Pick a whole state, a TV market or single stations. They scroll in one 📺 Local TV ticker, or one per state, with an optional **Breaking only** filter. 📌 gives a station a ticker of its own.
- **International:** 164 sources from 15 world regions, and a 🌐 **World Breaking** ticker of incidents anywhere in the world.
- **Industries & Watchlist:** eight industry tickers of cyber incidents, and a watchlist of companies. A headline that mentions one gets a cyan highlight, a 👁 tag and an optional pop-up. **Only security news** keeps it to breaches, hacks, ransomware, leaks and outages.
- **101 more built-in sources** (248 in all), including Service Outages, Vendor Security Advisories, Power Related News, Internet & Telecom News, Threat Intelligence, Data Breaches and Recalls & Safety, plus AP, Reuters, NBC News, CDC, FDA and the major sports leagues.
- **Status page:** feed health at a glance, with quick actions.
- **Headlines page**, and **live previews** on Display and Alerts.
- Every source page has a count, search, **Clear all** (asks first, with Undo), **Select all / Clear** per group, and **Test selected / Test all / Save results…** (a CSV file).
- **Updates:** What's new for the installed version, **Previous versions** (go back up to 3 versions), and a **Beta** channel.
- The Local TV, Industries and International lists refresh themselves from the TickerSec repository between versions, checked against their published checksums.

### Changed

- A source whose own feed fails tries its other addresses, then Google News headlines from the same site.
- A feed used by several tickers is fetched once and shared.
- Headlines with a partial link open the right page; headlines without one open a search for the headline.
- Combined tickers say "Couldn't reach…" only when every source fails; otherwise they say how many are unreachable.
- Watchlist matches appear in the `hatickersec_alert` event (`watch`).

## [1.0.6] - 2026-12-01

### Changed

- **The tickers always dock at the bottom of the screen.** With the tickers at the top, Home Assistant's menus were hard to reach on phones. The **Top of screen** and **Dashboard cards only** choices are gone from setup and from **Display**, and anyone who picked one is moved to the bottom on update. The HATickerSec dashboard card still works as before, and **This device** can still switch the docked tickers off on any single screen.

## [1.0.5] - 2026-11-18

### Fixed

- **CNN** showed an error, and even when it loaded, only stories from 2023: CNN stopped updating its own RSS feeds. CNN's live headlines now come through Google News.
- **PBS NewsHour** blocks requests that don't come from a web browser. HATickerSec still tries PBS's own feed first, and when it's blocked, uses PBS NewsHour's live headlines through Google News.

### Added

- Built-in sources can have a second address, used when a site blocks Home Assistant.
- One more try that sends every header a Chrome tab sends, for sites whose bot protection checks them.
- Clearer errors on a bar: when a site sends a web page instead of its feed, the bar names the page (its title, size and status), and a broken feed shows how much arrived.

## [1.0.4] - 2026-11-18

### Fixed

- Big feeds, or feeds that arrive slowly, were cut short after the first few kilobytes. That showed as **the feed is not valid XML (unclosed token …)** (CNN) or **site sent a web page instead of a feed** (PBS NewsHour). HATickerSec now reads the whole feed.
- Feeds with broken XML (unescaped characters, junk after the end) still show their headlines, read the forgiving way.

## [1.0.3] - 2026-11-18

### Fixed

- **Check for updates** reads the version from the release's own files, not the tag name, so a release tagged with the wrong number still installs. Before, it stopped with "the zip holds version …".

## [1.0.2] - 2026-11-18

### Changed

- **Check for updates** in the panel now installs the newest release straight from GitHub. No links or setup: select **Check for updates**, then **Install**, and restart Home Assistant. The Update entity and the once-per-version pop-up work the same way.
- The **Updates** tab no longer shows an update-link box.

## [1.0.1] - 2026-11-18

### Fixed

- Sources that answer with **HTTP 202** (the site is still preparing its feed), such as PBS NewsHour, showed **Couldn't reach … (HTTP 202)**. Any successful answer is accepted now, and a 202 without the feed gets one more try a few seconds later.

## [1.0.0] - 2026-11-18

### Added

- Glass ticker bars for Home Assistant: one smooth bar per news source, with its name, a **NEW** tag and the age of every headline. Click a headline to open the story; hover to pause it.
- Docked tickers along the bottom of every Home Assistant screen. Home Assistant makes room for them, so they never cover its toolbars, sidebar or buttons.
- A dashboard card, `custom:hatickersec-card`, with a title, a maximum height and a choice of sources or categories, and a visual editor.
- 147 built-in sources in 16 groups, including the consolidated **Cyber Breaking News** and **Breaking Across the U.S.** tickers, plus custom RSS and Atom feeds and the CISA Known Exploited Vulnerabilities catalog.
- Categories with a title strip and a bar per source; tap the strip to combine them into one bar.
- Keyword alerts in gold, breaking-news detection in red, a glow for new alerts, glass pop-ups on every open screen, five chimes with quiet hours, and Home Assistant notifications with an optional notify service.
- Headline translation with Google, MyMemory, LibreTranslate or DeepL.
- The **HATickerSec** panel in the sidebar, with every setting: news agencies, display, alerts with previews, updates and translation. **Test all agencies** checks every source.
- Per-device settings for the docked tickers, pop-ups and chimes.
- A setup step that picks up to four categories and where the tickers go.
- Entities: an on/off switch, **Show only NEW headlines**, **Pause scrolling** and **Hide docked tickers** switches, **Refresh now** and **Check for updates** buttons, **Latest alert**, **Headlines** and **Last updated** sensors, and an **Update** entity.
- The `hatickersec_alert` event, and the `hatickersec.refresh`, `hatickersec.preview`, `hatickersec.test_alert` and `hatickersec.toggle_category` actions.
- App updates from inside HATickerSec.
- The HATickerSec icon and logo in Home Assistant's lists (Home Assistant 2026.3 and later).
- A ready-to-go dashboard, `dashboards/breaking-news.yaml`.

# Akanksha & Akash — wedding wishes page

A static, single-page site, with no build step and no backend.

- `index.html`: the page itself.
- `config.js`: **the only file to edit** (names, date, your message, video, photos, music).
- `media/photos/`: put photos here and list them in `config.js`.

## What the page does by itself
The headline changes by date (IST):
| When | Headline |
|---|---|
| Before the wedding | "Our favourite two are getting hitched!" |
| 12 Dec 2026 | "It's shaadi day!" |
| First month after | "Just married!" |
| Rest of the first year | "Congrats on N months of marriage!" |
| Every 12 December from 2027 | "Happy Nth anniversary!" with a confetti burst |
| Other days after that | "Congrats on N years of marriage!" |

Below the hero, a **"Married for"** clock counts up live (years, months, days, hours, minutes, seconds) from 12 Dec 2026, 8 PM IST. The section stays hidden until then, so nothing on the page says "married" before the wedding.

## Couple photo
Put the photo in `media/` (e.g. `media/couple.jpg`) and set `couplePhoto: "media/couple.jpg"` in `config.js`. Until then their initials are shown in the frame.

## Wishes
Add one `{ from, text }` per friend in `config.js`. Each wish shows as a group-chat message.

**To preview any date**, add `?date=` to the URL, e.g. `?date=2027-12-12` or `?date=2026-12-12T19:59:50` (times are IST).

## Run locally
```
python -m http.server 4333 --directory C:/projects/akanksha-akash-wishes
```
Then open http://127.0.0.1:4333

## Photos
Resize photos to about 1600px on the long side (JPG, under 500 KB each) before adding them, because guests open this on phones.

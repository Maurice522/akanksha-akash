# Akanksha & Akash — wedding wishes page

A static, single-page site, with no build step and no backend.

- `index.html`: the page itself.
- `config.js`: **the only file to edit** (names, date, your message, video, photos, music).
- `media/photos/`: put photos here and list them in `config.js`.

## What the page does by itself
| When | What shows |
|---|---|
| Before 12 Dec 2026, 8:00 PM IST | "Best wishes to the soon-to-be" plus a countdown (on the day itself: "Today's the big day!") |
| After the pheras | "Congratulations / Just Married", a "Married for…" counter, and days to the next anniversary |
| Every 12 December (IST) from 2027 | "Happy Nth Anniversary", a confetti burst and the traditional anniversary name (Paper, Cotton, …) |

**To preview any date**, add `?date=` to the URL, e.g. `?date=2027-12-12` or `?date=2026-12-12T19:59:50` (times are IST).

## Run locally
```
python -m http.server 4333 --directory C:/projects/akanksha-akash-wishes
```
Then open http://127.0.0.1:4333

## Photos
Resize photos to about 1600px on the long side (JPG, under 500 KB each) before adding them, because guests open this on phones.

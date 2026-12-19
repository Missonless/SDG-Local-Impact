# Colleges Around Baneshwor

Web Technology (BIT60124) Assignment 1, SDG local impact site.

**Topic:** SDG 4, Quality Education. A list of 15 colleges and institutes around Baneshwor, Kathmandu.

**Live site:** https://missonless.github.io/SDG-Local-Impact/

## What it does

- Loads the records from `data.json` with `fetch()`
- Live search by name, area or program
- Filter by affiliation group (works together with search)
- Sort by year established or number of programs, both ways
- Summary box that changes with the search and filter
- Favourites saved in localStorage
- "Report a new place" form with validation, saved in localStorage
- Dark mode button, and `?category=Pokhara University` in the address filters the list

## Files

- `index.html`, `style.css`, `script.js`: the site
- `data.json`: the 15 records
- `sources.md`: where each record came from
- `AI_LOG.md`, `NETWORK.md`, `lighthouse.png`: to be added by me

## Running it

`fetch()` does not work from a file:// address. Run `python -m http.server` in this folder and open http://localhost:8000.

## Data

See `sources.md`. Details were last checked on 19 December 2026.

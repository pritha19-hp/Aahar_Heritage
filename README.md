# Aahar Concierge - responsive website

A responsive HTML/CSS/JavaScript website prototype for an AI-powered Kolkata food heritage experience.

## About

Aahar Heritage is a guide to Kolkata’s iconic food, local eateries, recipes, and stories.

## Live website

Visit the deployed site: [Aahar Heritage Website](https://pritha19-hp.github.io/Aahar_Heritage/).

## Run locally

- Easiest: open `index.html` in a modern browser. An internet connection is needed for Google Fonts, map tiles, Leaflet, and remote photography.
- Recommended: from this folder run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Included
- Responsive desktop, tablet and mobile layouts
- Kolkata interactive map with approximate discovery pins (OpenStreetMap / Leaflet)
- Curated food trail cards and category filters
- Tasting passport saved in browser localStorage
- Kolkata food historian with a local source-backed knowledge set and linked references

## Food Historian
The Food Historian uses a locally curated, source-linked knowledge set in `food-historian-knowledge.js` and the editable food guide listings. It is not an LLM and does not make live web searches. For a real LLM-backed assistant, add a server-side endpoint and keep provider API keys on the server, never in browser-delivered files.

## Notes
- Opening hours, availability, prices and exact shop entrances are not verified by this prototype. Confirm details before visiting.

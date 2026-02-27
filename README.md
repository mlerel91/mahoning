# Mahoning: Film for Life (MVP Prototype)

A mobile-first web prototype of the Mahoning Drive-In companion app concept.

## Included MVP Screens

- Now Showing with a prominent **Buy Tickets** CTA
- Double Feature Generator
- Podcast tab
- Shop tab with Merchbin deep-link + embedded store frame
- Profile tab with saved and attendance summary

## Run locally

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Notes

- Ticket button currently links to the primary Mahoning website until a dedicated ticketing endpoint is confirmed.
- Shop uses Merchbin (`https://merchbin.net/collections/mahoning-drive-in-theater`) and can be replaced with native checkout in a future phase.

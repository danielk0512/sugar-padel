# Sugar Padel – Webshop & Booking

Professionel React-webshop til Sugar Padel med bookingsystem.

**Brand:** Sugar Padel  
**Tagline:** Play Your Way  

## Farver
- Mørkegrøn: `#193C32`
- Lys grøn: `#B7EF67`
- Baggrund: `#F6F7F2`
- Tekst: `#17231F`

## Funktioner (frontend demo)

- ✅ Flersidet React-app med React Router
- ✅ Responsive design (mobile-first)
- ✅ Shop med kategorier, filtrering, sortering og søgning
- ✅ Produktsider
- ✅ Kurv med localStorage-persistens
- ✅ Checkout (demo – klar til Stripe)
- ✅ Multi-step bookingsystem (gemmer lokalt)
- ✅ Om os, Kontakt, Min konto, Adminpanel
- ✅ Klar til Netlify

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Lucide React icons

## Installation

```bash
cd sugar-padel
npm install
npm run dev
```

Åbn http://localhost:5173

## Build til produktion

```bash
npm run build
```

Output ligger i `dist/`. Upload mappen eller hele projektet til Netlify.

## Netlify deployment

1. Push til GitHub eller træk ZIP ind i Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Redirects er allerede sat op via `public/_redirects` og `netlify.toml`.

## Næste skridt (backend)

1. **Supabase**
   - Opret projekt
   - Tabeller: `profiles`, `products`, `categories`, `orders`, `order_items`, `bookings`, `training_types`
   - Aktiver Auth + Storage
   - Opsæt RLS

2. **Stripe**
   - Opret Stripe-konto
   - Brug Stripe Checkout (server-side eller Stripe Functions)
   - Erstat demo-checkout med rigtig session

3. **Admin**
   - Beskyt `/admin` med rolle-check (Supabase)
   - CRUD for produkter, ordrer og bookinger

## Sider

| URL | Beskrivelse |
|-----|-------------|
| `/` | Forside |
| `/shop` | Alle produkter |
| `/shop/padelbat` | Padelbat |
| `/shop/padelsko` | Padelsko |
| `/shop/tilbehoer` | Tilbehør |
| `/product/:slug` | Produktside |
| `/cart` | Kurv |
| `/checkout` | Checkout |
| `/booking` | Træning & booking |
| `/about` | Om os |
| `/contact` | Kontakt |
| `/account` | Min konto |
| `/admin` | Adminpanel |

## Licens

Privat projekt til Sugar Padel.

# Synthosphere Foundation Website

Responsive React + Vite website scaffold based on the supplied Synthosphere Foundation brief.

## Included
- Home page with the requested priority order and all five official objectives.
- About, Initiatives, initiative detail, Impact, Gallery, Get Involved, Donate, Contact and legal pages.
- Responsive sticky navigation, mobile menu, gallery category filter and image lightbox.
- Contact, volunteer and donation-enquiry forms with client-side required-field checks.
- Express API with Zod validation for the three form types.
- Royal blue / navy / white visual system using Poppins and Inter.

## Run locally

Requirements: Node.js 18+.

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173).

Run the API in a second terminal:

```bash
cp .env.example .env
npm run server
```

The API listens on http://localhost:4000. For local development, configure a Vite proxy in `vite.config.js` (example below) so `/api` requests reach the Express server:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins:[react()], server:{ proxy:{ '/api':'http://localhost:4000' } } });
```

## Important before public launch

1. Replace all sample/placeholder photography with real, permission-cleared Foundation photographs. The current remote images are illustrative and must not be presented as actual Foundation activities.
2. Replace the official email, phone and registered office placeholders. Add a map only after verifying the registered office address.
3. Connect the Express handlers to Supabase/PostgreSQL, configure secure access controls, spam protection, privacy retention and email notifications. The current API validates requests but does not persist them.
4. Donation form currently records an enquiry only. It does **not** collect money or initiate a payment. Integrate a payment provider only after legal identity, bank account and compliance details are verified.
5. Do not publish registration numbers, 80G/12A claims, CSR eligibility, tax advice, bank/UPI details or impact statistics until documented and verified.
6. Add a production admin panel with authentication, role-based access and audit logging before enabling content management.
7. Review privacy policy, terms and disclaimer with the Foundation's authorized representative/legal adviser.

## Build

```bash
npm run build
```

The production frontend is generated in `dist/`.

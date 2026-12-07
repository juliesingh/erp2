# Aurenza Academy ERP — No-Database Vercel Edition

This is a self-contained Next.js application. It does not require Supabase, database credentials, API keys or environment variables.

## Project structure
The repository root must contain `package.json`, `next.config.mjs`, `tsconfig.json`, `public/` and `src/app/`. Do not set Vercel Root Directory to a nested folder.

## Deploy to Vercel
1. Download and extract this ZIP.
2. Upload the contents of the extracted `aurenza-erp-no-db` folder to the ROOT of a GitHub repository. `package.json` must be visible on the repository home page.
3. In Vercel, import that repository.
4. Framework Preset: Next.js.
5. Root Directory: `./` (repository root).
6. Build Command: `npm run build`.
7. Install Command: `npm install`.
8. Deploy. No environment variables are required.

## Features
- Aurenza Academy logo preloaded; replace/remove/restore in Brand & Settings.
- Dashboard, client directory and full vendor directory fields.
- Quotations, proforma invoices and tax invoice draft builder.
- GST / non-GST selector; CGST+SGST or IGST presentation; item-level GST rates.
- Editable course/service, description, governing body, delivery mode, quantity, unit price and GST columns.
- Automatic document numbers by type and year.
- Admin approval step: documents are pending until approved; sharing actions are available only after approval.
- Print preview; choose "Save as PDF" in the browser print dialog.
- Email compose and WhatsApp click-to-chat with prefilled message.
- Basic purchase order, vendor bill and payment record screens.
- Browser localStorage persistence, JSON backup and restore.

## Critical limitations of no-database edition
- All data is stored only in the browser/device that created it. It is not shared with other employees or devices. Clearing browser storage may delete the data; export backups regularly.
- Approval is an in-app status workflow on this browser, not a secure role-based approval system.
- Email opens the user's mail app; it does not automatically attach the PDF. Download the PDF and attach it yourself.
- WhatsApp opens a chat with a prepared message; attach the downloaded PDF yourself. Automated PDF delivery requires WhatsApp Business API.
- Purchase orders, vendor bills and payment records are basic starter records, not a complete accounting ledger.
- Tax calculations are indicative. This does not certify GST compliance. Before issuing tax invoices, verify GSTIN, place of supply, intra/inter-state tax, HSN/SAC, invoice rules and any e-invoice/e-way bill requirements with a qualified GST professional.
- A proforma invoice is not a tax invoice.

## Local development
Requires Node.js 20+:
```bash
npm install
npm run dev
```
Open http://localhost:3000.

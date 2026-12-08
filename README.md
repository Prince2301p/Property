# Property — MERN Stack Real Estate Platform

A complete 9-module MERN (`MongoDB`, `Express`, `React`, `Node.js`) real estate portal & Lead CRM for **Property**.

## Implemented Modules

1. **Homepage (`/`)**: Hero banner, multi-tab Property Search bar, Featured Projects, Popular Gandhinagar Locations (Sargasan, Kudasan, Raysan, GIFT City, Randesan, Koba), Latest Properties, Zero-Brokerage Trust Highlights, Testimonials, FAQs Accordion, and Blog Insights.
2. **Property Listing & Search (`/properties`)**: Filter by Residential/Commercial/Plot, Location, Budget range, BHK/Configuration, Possession Status, Keyword search, Sorting, Grid/List view toggle, and Server-side Pagination.
3. **Project Details (`/projects/:slug`)**: Gallery with lightbox, Floor Plans switcher, Project Overview, Price & Configurations table, Amenities grid, GujRERA verification box, Developer profile, Interactive Map + Google Maps link, Related Projects, and Enquiry Form.
4. **Property Comparison (`/compare`)**: Side-by-side comparison for up to 3 projects across price, price/sq.ft., location, configurations, RERA ID, developer, and full amenities matrix.
5. **Admin Dashboard (`/admin`)**: JWT-protected Admin CRM with Analytics KPIs & pipeline charts, full Property CRUD, Multer local upload for gallery & floor plans (`/uploads`), User role/status management, and Testimonials/FAQs/Blogs CMS.
6. **Lead Management CRM**: Contact forms, Request Callback modal, Project Enquiries, Lead pipeline status (`New` → `Closed Won` / `Lost`), scheduled follow-up dates, dated follow-up notes, and one-click WhatsApp outreach.
7. **Blog & SEO (`/blog`, `/blog/:slug`, `/locations/:slug`, `/sitemap.xml`)**: SEO-friendly slug URLs, dynamic `<title>` and `<meta name="description">`, dynamic XML sitemap (`/sitemap.xml`), and 6 location landing pages.
8. **Company Pages**: `/about`, `/services`, `/contact` (Sargasan Main Branch & GIFT City Branch), `/privacy-policy`, and `/terms-and-conditions`.
9. **Additional Features**: Responsive mobile drawer & layout, Floating WhatsApp button (`+91 98240 74454`), Interactive Maps (`Leaflet` + Open in Google Maps), 6-digit OTP Phone Verification (`/api/auth/otp/send` & `/verify`), Email notifications (`Nodemailer` with local dev fallback), and Social sharing.

## Quick Start

1. Ensure **MongoDB** is running on `mongodb://127.0.0.1:27017`.
2. Install dependencies (already installed if built):
   ```bash
   npm run install:all
   ```
3. Seed sample Gandhinagar projects, locations, blogs, FAQs, testimonials & leads:
   ```bash
   npm run seed
   ```
4. Start both API (`:5000`) and React Vite app (`:5173`):
   ```bash
   npm run dev
   ```

## Seeded Demo Accounts
- **Admin Dashboard (`/login` → `/admin`):** `admin@property.com` / `Admin@123`
- **Buyer Account:** `buyer@example.com` / `Buyer@123`

## Hero.io
Hero.io is a modern app discovery and management platform where users can browse, search, and install their favorite apps. Built with a clean React-based frontend and a JSON-driven data layer, it delivers a smooth, app-store-like experience across all devices.

# Hero.io — Pending Features & Roadmap

## ✅ Current Features

- [x] Header with logo (links to home) and navigation bar
- [x] Active route indication on nav links
- [x] Contribution button linking to GitHub profile
- [x] Custom footer
- [x] JSON app data layer
- [x] Home — hero banner with App Store and Play Store buttons
- [x] Home — stats section with three platform cards
- [x] Home — top apps grid (8 apps, 4-column layout)
- [x] App card showing image, title, downloads, and average rating
- [x] Card click navigates to the App Details page
- [x] Custom 404 error page for unmatched routes
- [x] SPA redirect rules configured on host (Vercel / Netlify / Cloudflare) so reloading any route never returns a 404

---

## 🔧 Core Requirements (Pending)

### All Apps Page
- [ ] Total app count displayed alongside the search bar
- [ ] Live search filtering by title (case-insensitive)
- [ ] "No App Found" message when search yields no results

### App Details Page
- [ ] Install button becomes **disabled** after click
- [ ] Install button text changes to **"Installed"** after click
- [ ] Success toast notification shown after installation
- [ ] "App Not Found" message for invalid app IDs
### Others
- [ ] **Loading animation** — shown during page navigation between routes
- [ ] **Loading animation** — shown during live search operation
- [ ] **My Installation page** — displays all locally installed apps as cards
- [ ] **Uninstall button** — removes app from UI and localStorage on click
- [ ] **Uninstall toast** — shows a relevant confirmation message after removal
- [ ] **Sort by downloads dropdown** — High-to-Low and Low-to-High options on the Installation page

---

## 🔮 Future Version (Planned)

### Developer Experience
- [ ] Migrate codebase to **TypeScript** for type safety
- [ ] Adopt **Modular Pattern** for scalable folder structure
- [ ] Add **ShadCN** component library

### Backend & Database
- [ ] Replace JSON data with a **Node.js + Express.js** REST API
- [ ] Integrate **MongoDB + Mongoose** for persistent app data storage
- [ ] Migrate to **PostgreSQL** for relational data needs

### Auth & Access Control
- [ ] Add **Firebase Authentication** (email/password + social login)
- [ ] Implement **Role Based Access Control (RBAC)** — admin vs. regular user
- [ ] Explore **BetterAuth** as an alternative auth solution

### Platform Features
- [ ] Migrate to **Next.js** for SSR, SEO, and file-based routing
- [ ] Integrate a **payment method** (e.g. Stripe) for premium app listings
- [ ] **AI integration** — smart app recommendations based on install history

### Quality & Testing
- [ ] Write unit and integration tests (**Jest + React Testing Library**)
- [ ] Set up **CI/CD pipeline** to run tests on every push

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React.js** | UI component architecture and state management |
| **React Router** | Client-side routing and active link handling |
| **Tailwind CSS** | Utility-first responsive styling |
| **DaisyUI** | Pre-built Tailwind component library |
| **Node.js** | JavaScript runtime environment |

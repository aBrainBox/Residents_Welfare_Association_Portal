# The Aurelia Crest — Residents Welfare Association (RWA) Portal Website Template

A commercial-grade, responsive **Residents Welfare Association (RWA) Portal Website Template** designed for gated communities, apartment complexes, residential societies, and housing associations.

## Pages Included (9 Complete Pages)

1. **`index.html` (Home 1 — Community Portal Edition)**:
   - Fixed top navigation bar (`Home`, `About`, `Facilities`, `Events`, `Contact`, `Dashboard`, `RTL` toggle, Light/Dark Theme toggle, and `Sign Up` CTA button).
   - Hero section with headline *"A Better Community Begins Together."*, dual CTAs, and live community operations snapshot.
   - Interactive **Community Notices & Announcements** board with category filter pills, live search, urgent/important indicators, and full circular reader modal.
   - **Facilities Overview** showcasing 8 residential amenities with operating hours and rules modal.
   - **Upcoming Community Events** showcase with interactive RSVP & detail modal.
   - About the Residential Community, 6 Management Pillars, Statistics, Resident Testimonials, Essential Contact Directory, and Multi-Column Footer (white ground in light mode).
2. **`home-2.html` (Home 2 — Architectural & Editorial Edition)**:
   - Distinct editorial monograph hero with residential tower directory and campus telemetry caption.
   - Visually prominent **Aurelia Gazette & Circular Ledger** with pinned priority circular and chronological ledger rows.
   - Interactive 4-Zone Tabbed Architectural Amenities Showcase.
   - Horizontal Community Almanac event strips & Open-Book Financial/Sustainability Transparency section.
3. **`facilities.html` (Residential Amenities Showcase)**:
   - Uniform centered page hero + large editorial amenity showcases & filterable directory of all 10 facilities (Clubhouse, Swimming Pool, Fitness Center/Gym, Children's Play Area, Landscaped Gardens, Community Hall, Indoor Games Room, Sports Courts, Walking & Jogging Tracks, Parking & EV Facilities).
   - Quick-reference operating hours table and interactive slot enquiry modal.
4. **`events.html` (Community Events & Gatherings)**:
   - Uniform centered page hero + featured signature event spotlight, category filter pills (`Community Festivals`, `Cultural Celebrations`, `Sports Competitions`, `Children's Activities`, `Residents' Meetings`), live search, RSVP modal, and Past Event Highlights archive.
5. **`about.html` (About the Community & RWA)**:
   - Uniform centered page hero + statutory association overview, Vision & Mission, Association Objectives, Resident Welfare Initiatives, Security & Maintenance Commitment, and editable Managing Committee profiles.
6. **`contact.html` (Contact & Resident Enquiry)**:
   - Uniform centered page hero + RWA Secretariat address, clickable phone (`tel:`) and email (`mailto:`) links, office hours, validated **Resident Enquiry Form**, 24/7 Emergency Contact Directory, and interactive campus map section.
7. **`dashboard.html` (Resident Self-Service Dashboard)**:
   - Full-height left sidebar (`Overview`, `Pay Maintenance`, `Book Clubhouse`, `Raise Complaint`, portal link, and pinned bottom `Logout` action).
   - Interactive billing receipt table, Clubhouse facility booking manager with cancellation, and estate complaint ticket tracker.
8. **`login.html` (Resident Portal Login)**:
   - Standalone centered authentication card (no navbar/footer) with top-center brand crest & name, separate-line inputs, password visibility toggle, inline Remember Me + Forgot Password row, Google & Apple social buttons, and password recovery modal.
9. **`signup.html` (New Resident Registration)**:
   - Standalone centered registration card (no navbar/footer) with top-center brand crest & name, every input field on its own separate line (Full Name, Email, Mobile, Tower/Block selector, Flat Number, Password + Confirm Password with visibility toggles and strength indicator), Google & Apple social buttons, and Community Bylaws preview modal.

## Customization & Assets

- **Brand Favicon & Photography**: Custom brand crest favicon (`assets/img/favicon.svg`) and residential photography in `assets/img/`.
- **Styles & Theme Tokens**: Edit CSS variables in `assets/css/style.css` (`:root` and `[data-theme="dark"]`, plus `[dir="rtl"]` overrides).
- **Notices, Facilities & Events Modal Data**: Edit `assets/js/data.js` (`window.RWA_SAMPLE_DATA`).
- **Interactive Logic**: See `assets/js/main.js` for `localStorage` light/dark theme & RTL (`rwa_portal_dir_v1`) persistence, fixed-navbar height sync, category filtering, modals, form validation, and dashboard workflows.


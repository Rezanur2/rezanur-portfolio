import type { Project } from "@/types/portfolio";

/**
 * Project content is based on the public repositories and live sites
 * inspected in 2026. Keep descriptions factual and update them
 * if a project changes.
 */
export const projects: Project[] = [
  {
    slug: "wedplan",
    name: "WedPlan",
    tagline:
      "Curated wedding planning, validated bookings, and vendor memberships.",
    summary:
      "A full-stack, role-based wedding planning platform connecting Couples (Customers), Vendors, and Admins with service discovery, validated booking workflows, admin moderation, and verified Stripe monthly Premium subscriptions.",
    category: "Full-Stack Wedding Planning Platform",
    projectType: "Full-stack web application",
    role: "Full-stack design and development",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Express.js 5",
      "Node.js",
      "MongoDB",
      "Better Auth",
      "JWT (JWKS / jose)",
      "Stripe",
      "Tailwind CSS v4",
      "ShadCN UI",
      "Framer Motion",
      "ImgBB",
    ],
    image: "/images/projects/wedplan.png",
    imageAlt:
      "Preview of the WedPlan wedding planning platform homepage featuring hero search and curated service discovery",
    liveUrl: "https://wedplan-client-cyan.vercel.app",
    liveApiUrl: "https://wedplan-server-orpin.vercel.app",
    githubUrl: "https://github.com/Rezanur2/wedplan-client",
    githubServerUrl: "https://github.com/Rezanur2/wedplan-server",
    overview: [
      "WedPlan is a full-stack, role-based wedding planning platform designed to connect Couples (Customers), Vendors, and Administrators within one coordinated marketplace. Visitors can explore curated wedding services across six categories, filter by keyword, category, and location, sort listings by price, and submit validated booking requests on protected service detail pages.",
      "The application runs on a decoupled architecture pairing a Next.js 16 (App Router), React 19, and TypeScript client with an Express.js 5 ES-module REST API backed by MongoDB. Authentication combines Better Auth (email/password and Google OAuth with role preservation) and remote JWKS JWT verification via jose, while vendor service limits, admin moderation, and $49/month Stripe Premium subscriptions are enforced server-side with signed webhooks.",
    ],
    problem:
      "Wedding planning often relies on fragmented vendor listings, opaque pricing, and informal inquiries that leave room for unmoderated services, double-booked event dates, or self-booking conflicts. Multi-role marketplaces also require strict server-side authorization across Customers, Vendors, and Admins alongside verified payment lifecycles for paid vendor memberships.",
    features: [
      "Public service marketplace with keyword search, category and location filters, and Low-to-High / High-to-Low price sorting",
      "Protected service detail pages with multi-image galleries, transparent pricing, vendor details, and booking inquiry forms",
      "Booking validation blocking self-bookings, non-customer requests, paused/unapproved listings, past dates, and duplicate active dates",
      "Better Auth email/password and Google OAuth authentication with role preservation and ImgBB profile photo uploads",
      "Three role-based dashboards (Customer, Vendor, Admin) protected by Better Auth sessions and remote JWKS JWT verification",
      "Vendor workspace with 3-service Free tier cap, availability toggles, booking accept/reject actions, and studio name syncing",
      "Stripe Checkout monthly Premium vendor plan ($49/month) with webhook verification, period-end cancellation, and auto-downgrade",
      "Admin moderation console with user search/blocking, session invalidation, service review and CSV export, and Total Revenue ledger",
      "Responsive layout across mobile, tablet, and desktop viewports with Framer Motion reveal transitions",
    ],
    challenges: [
      {
        title: "Cross-service JWKS JWT verification & role-based access control",
        description:
          "Authentication lives in Better Auth on the Next.js client, while marketplace resources are served by the Express.js 5 backend. Every protected API call verifies Bearer JWTs against Better Auth's remote /api/auth/jwks endpoint using jose, enforces server-side roles (customer, vendor, admin), and rejects blocked accounts while invalidating active sessions whenever an admin blocks a user or updates a role.",
      },
      {
        title: "Multi-condition booking rules & conflict prevention",
        description:
          "Before persisting an inquiry, the Express booking endpoint verifies that the listing is approved and available, ensures the requester has the customer role, blocks vendors from booking their own services, rejects past event dates, and prevents duplicate active bookings for the same service and date.",
      },
      {
        title: "Verified Stripe monthly subscriptions & webhook sync",
        description:
          "Instead of trusting client-side checkout redirects, Premium upgrades ($49/month) record pending checkout attempts and verify cryptographic stripe-signature headers on POST /api/webhooks/stripe across checkout.session.completed, checkout.session.expired, customer.subscription.updated, and customer.subscription.deleted events. Live subscription checks also auto-downgrade expired memberships and support period-end cancellation.",
      },
      {
        title: "Free-tier service caps & vendor profile synchronization",
        description:
          "Free vendors are limited to three non-rejected listings server-side, while Premium vendors unlock unlimited services and priority sorting. Profile endpoints allow updating display names, ImgBB avatars, and Vendor studio names—syncing studio changes across existing service listings—while rejecting self-updates to role or subscriptionPlan.",
      },
    ],
    improvements: [
      "Add automated email notifications for booking confirmations, rejections, and upcoming subscription renewals.",
      "Introduce verified couple reviews and an interactive vendor availability calendar on service detail pages.",
      "Add automated integration tests covering booking validation rules, role guards, and Stripe webhook handlers.",
      "Implement server-side cursor pagination and API rate limiting as the verified vendor catalog grows.",
    ],
    limitation:
      "Service discovery, validated bookings, authentication, and Stripe subscription workflows require live connectivity to the deployed Express API on Vercel, MongoDB Atlas, ImgBB, and Stripe (configured in Test Mode).",
  },
  {
    slug: "book-nook",
    name: "Book Nook",
    tagline: "Discover, contribute, and borrow books with real-time inventory.",
    summary:
      "A full-stack library management application that allows users to discover books, contribute books, borrow available copies, and manage their borrowing history.",
    category: "Full-Stack Library Management Platform",
    projectType: "Full-stack web application",
    role: "Full-stack design and development",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "Node.js",
      "MongoDB",
      "Better-Auth",
      "Tailwind CSS",
    ],
    image: "/images/projects/book-nook.png",
    imageAlt:
      "Preview of the Book Nook full-stack library management platform showing book discovery and borrowing",
    liveUrl: "https://booknook-frontend-gray.vercel.app/",
    githubUrl: "https://github.com/Rezanur2/book-nook-client",
    githubServerUrl: "https://github.com/Rezanur2/book-nook-server",
    overview: [
      "Book Nook is a full-stack library management platform designed to make community book sharing, discovery, and borrowing transparent and automated. Readers can explore available books across diverse categories, contribute new titles to the catalog, borrow available physical copies, and manage active loans and return statuses through a personal user dashboard.",
      "The application is architected with a decoupled frontend and backend. The client is built with Next.js App Router, TypeScript, and Tailwind CSS, featuring Better-Auth for authentication. The backend is an Express.js REST API using the official MongoDB native driver, validating client requests using cryptographic JWT verification backed by remote JWKS.",
    ],
    problem:
      "Community libraries and informal book collections often face tracking difficulties: missing inventory records, unreturned copies, and cumbersome manual lending logs. Book Nook provides a centralized system that enforces dynamic inventory counts, prevents duplicate borrowing of the same title by a single user, and offers clear tracking for active and returned books.",
    features: [
      "Email/password and Google authentication using Better-Auth",
      "Book discovery with category-based filtering and instant search",
      "Book borrowing and return management with dynamic inventory updates",
      "Personal book management, borrowing history, and protected dashboard routes",
      "Book contribution workflow with title, author, category, and quantity inputs",
      "Duplicate loan prevention preventing multiple simultaneous borrows of the same title",
      "Atomic inventory decrement on borrow and increment on return",
      "Responsive layout designed for mobile, tablet, and desktop viewports",
    ],
    challenges: [
      {
        title: "Cross-service authentication & remote JWKS token verification",
        description:
          "Authentication is managed via Better-Auth on the Next.js client, which generates cryptographically signed JWT tokens. The Express backend validates every protected request by pulling the public keyset from the remote JWKS endpoint and verifying token signatures without storing sensitive shared secrets in the server environment.",
      },
      {
        title: "Atomic inventory management during borrowing & returning",
        description:
          "To prevent race conditions where multiple users attempt to borrow the last available copy of a popular book simultaneously, borrowing operations execute atomic conditional updates in MongoDB ($inc: { quantity: -1 } where quantity > 0). When a book is returned, the borrow record is marked as returned and the book quantity is atomically incremented back into the pool.",
      },
      {
        title: "Guarding against duplicate active borrows",
        description:
          "Before authorizing a loan, the API queries the borrowRecords collection to confirm whether the requesting user already has an active (unreturned) loan for that specific book. If an active record is found, the server rejects the request with a clear message rather than creating redundant loans.",
      },
      {
        title: "Protecting client routes and backend API endpoints",
        description:
          "Client-side routes for contributing books, viewing borrow histories, and accessing user dashboards are guarded by auth middleware that redirects unauthenticated visitors to login. On the server side, an Express authentication middleware decodes verified claims and binds the authenticated user payload to incoming requests.",
      },
    ],
    improvements: [
      "Add automated email reminders for books approaching their return due dates.",
      "Implement a reservation waitlist queue when all copies of a book are currently borrowed.",
      "Add full-text search across titles, authors, and book descriptions using MongoDB text indexes.",
      "Introduce rate limiting on borrowing endpoints and end-to-end integration tests for inventory transactions.",
    ],
    limitation:
      "Book discovery and lending transactions require active network connectivity to the deployed Express backend on Vercel and the MongoDB cluster.",
  },
  {
    slug: "bazar-dor",
    name: "Bazar Dor",
    tagline: "Everyday market prices, gathered in one place.",
    summary:
      "A Bengali-first market price explorer with category browsing, price sorting, product details, and optional accounts.",
    category: "Market price explorer",
    projectType: "Individual learning project",
    role: "Design and development",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "daisyUI",
      "Better Auth",
      "MongoDB",
      "REST API",
    ],
    image: "/images/projects/bazar-dor.png",
    imageAlt:
      "Screenshot of the Bazar Dor homepage showing market product prices in Bengali",
    liveUrl: "https://bazar-dor-sigma-six.vercel.app/",
    githubUrl: "https://github.com/Rezanur2/Bazar-Dor",
    overview: [
      "Bazar Dor is a Next.js application that presents daily market prices for common products in Bangladesh. Visitors can browse categories, see which items have moved up or down, sort the catalog by price, and open a product to compare prices across different markets.",
      "The project also includes an account system: email/password registration with email verification, Google and GitHub sign-in, and a profile page where a signed-in user can update their details.",
    ],
    problem:
      "Market prices for everyday goods are scattered across sources and can be difficult to compare. Bazar Dor brings that information into a single, browsable interface, with clear price movement indicators and product-level details.",
    features: [
      "Bengali-language homepage with rising and falling price sections",
      "Category routes for browsing products by type",
      "Price sorting through URL search parameters",
      "Product detail pages with minimum, maximum, and average market prices",
      "Bengali number and unit formatting helpers",
      "Email/password authentication with email verification",
      "Google and GitHub sign-in, plus profile editing",
      "Loading, empty, and product-not-found states",
    ],
    challenges: [
      {
        title: "Turning readable slugs into API lookups",
        description:
          "Product pages use readable slugs, while the external API looks products up by numeric ID. The page fetches the catalog first, resolves the matching product, then requests its details. It also handles a missing or unavailable product with a dedicated not-found view.",
      },
      {
        title: "Comparing prices across markets",
        description:
          "A single product can have prices from several markets. The detail page normalizes those values, calculates the minimum, maximum, and average, and falls back to today's price when market data is unavailable.",
      },
      {
        title: "Presenting prices in Bengali",
        description:
          "The interface converts numbers and units into Bengali-friendly labels so the price data feels natural to the intended audience.",
      },
      {
        title: "Wiring authentication and email delivery",
        description:
          "Better Auth is connected to MongoDB, with Resend handling verification emails and optional Google/GitHub providers configured through environment variables. Keeping those credentials out of source code was an important part of the setup.",
      },
    ],
    improvements: [
      "Add a search field for finding products directly by name.",
      "Add automated tests around price calculations and slug resolution.",
      "Add a clearer error state for temporary API failures.",
      "Consider replacing the third-party price API with a data source that can be maintained long term.",
    ],
    limitation:
      "The live application depends on an external market-price API and configured authentication credentials.",
  },
  {
    slug: "bangla-news-24",
    name: "Bangla News 24",
    tagline: "A calmer way to read the day's news in Bengali.",
    summary:
      "A responsive Bengali news experience with section-based curation, article pages, and optional account features.",
    category: "News application",
    projectType: "Individual learning project",
    role: "Design and development",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "daisyUI",
      "Better Auth",
      "MongoDB",
      "REST API",
    ],
    image: "/images/projects/bangla-news-24.png",
    imageAlt:
      "Screenshot of the Bangla News 24 homepage with a lead story and news sections",
    liveUrl: "https://bangla-news-24-dusky-eight.vercel.app/",
    githubUrl: "https://github.com/Rezanur2/bangla-news-24",
    overview: [
      "Bangla News 24 is a Next.js news site that organizes articles from a news API into a lead story, themed sections, and a most-read sidebar. Readers can move from the homepage into category pages and full article views.",
      "The project also includes optional accounts. Visitors can sign in with email/password or Google, and signed-in users can edit their profile information.",
    ],
    problem:
      "A news homepage can easily become a wall of links. This project groups stories into clear sections, gives the lead story room to breathe, and keeps a separate most-read list for quick scanning.",
    features: [
      "Lead story with a grid of additional top stories",
      "Multiple curated news sections on the homepage",
      "Most-read sidebar populated from the news API",
      "Category routes for politics, world, economy, sports, technology, and more",
      "Article pages with images, summaries, word count, and Bengali dates",
      "Email/password and Google sign-in",
      "Profile editing for signed-in users",
      "Responsive layouts and a custom 404 page",
    ],
    challenges: [
      {
        title: "Working with a deeply nested article shape",
        description:
          "Article descriptions arrive as nested content blocks rather than a single string. The detail page pulls the text from the first supported block so the summary can be displayed consistently.",
      },
      {
        title: "Formatting dates for Bengali readers",
        description:
          "Publication dates are formatted with the Bengali locale and a long date/time style, rather than leaving the raw API timestamp in the interface.",
      },
      {
        title: "Composing a multi-section homepage",
        description:
          "The homepage receives a list of sections and splits the first section into the lead area while mapping the rest into separate blocks. Each block keeps its own responsive article grid.",
      },
      {
        title: "Adding account features without distracting readers",
        description:
          "Authentication and profile editing live alongside the reading experience. Better Auth connects to MongoDB, with Google sign-in configured through environment variables.",
      },
    ],
    improvements: [
      "Add search and pagination for larger result sets.",
      "Add loading and error states around the news API.",
      "Use caching or revalidation to reduce repeated API requests.",
      "Add stronger shared types for the nested article response.",
    ],
    limitation:
      "News content is supplied by a third-party API, and account features depend on configured MongoDB and Google credentials.",
  },
  {
    slug: "fitlog",
    name: "FitLog",
    tagline: "Plan the session. Log the work. See the totals.",
    summary:
      "A workout library and daily planner built around a five-exercise limit, saved workouts, sorting, and session metrics.",
    category: "Fitness planner",
    projectType: "Individual learning project",
    role: "Design and development",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "daisyUI",
      "React Context",
      "react-icons",
      "react-toastify",
    ],
    image: "/images/projects/fitlog.png",
    imageAlt:
      "Screenshot of the FitLog fitness planner homepage with a dark workout library layout",
    liveUrl: "https://fit-log-gamma-two.vercel.app/",
    githubUrl: "https://github.com/Rezanur2/fit-log",
    overview: [
      "FitLog is a workout library and planning app. Visitors can browse exercises, open a detail page, and add workouts to a plan for the day. The plan has a five-exercise cap and prevents the same workout from being added twice.",
      "A separate saved list holds workouts for later. The plan page can sort exercises by duration, calories, or rating, and it shows totals for the current selection.",
    ],
    problem:
      "Choosing exercises and keeping track of a session can be messy. FitLog focuses on a small, clear workflow: find a workout, understand what it involves, add it to today's plan, and see the combined time and calorie estimates.",
    features: [
      "Workout library with difficulty, duration, calories, and rating",
      "Workout detail pages with instructions and muscle groups",
      "Today's plan with a maximum of five exercises",
      "Duplicate prevention when adding workouts",
      "Save-for-later list managed separately from today's plan",
      "Sorting by duration, calories, or rating",
      "Total exercise, duration, and calorie summaries",
      "Mark-as-done and remove actions with toast feedback",
      "Loading states and a custom 404 page",
    ],
    challenges: [
      {
        title: "Sharing a plan across routes",
        description:
          "The library, workout details, and plan page all need access to the same selections. A React Context provider holds the plan and saved lists so the pages can read and update one shared state.",
      },
      {
        title: "Enforcing the workout limit",
        description:
          "The add action checks both the five-exercise cap and whether the workout is already in the plan. Each case returns a clear toast message instead of silently ignoring the action.",
      },
      {
        title: "Sorting without changing the source list",
        description:
          "The plan page copies the selected workouts before sorting, which keeps the original state intact while presenting a different order.",
      },
      {
        title: "Deriving useful session totals",
        description:
          "Exercise count, total minutes, and total calories are calculated from the active list, so the summary updates whenever an item is added, completed, or removed.",
      },
    ],
    improvements: [
      "Persist today's plan and saved workouts across page refreshes.",
      "Add a workout history view for completed sessions.",
      "Add filtering by muscle group or equipment.",
      "Add tests for the five-item limit, duplicate prevention, and totals.",
    ],
    limitation:
      "The plan and saved workouts currently live in React state only, so they reset on a full page refresh.",
  },
  {
    slug: "devstack",
    name: "DevStack",
    tagline: "Explore technologies. Build your own stack.",
    summary:
      "A React single-page app for browsing a technology catalog and assembling a personal development stack.",
    category: "React single-page app",
    projectType: "Individual learning project",
    role: "Design and development",
    tech: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "daisyUI",
      "react-icons",
      "react-toastify",
    ],
    image: "/images/projects/devstack.png",
    imageAlt:
      "Screenshot of the DevStack homepage showing technology cards and a stack builder",
    liveUrl: "https://devstackrezanur.netlify.app/",
    githubUrl: "https://github.com/Rezanur2/DevStack",
    overview: [
      "DevStack is a React and Vite single-page application. It loads a local JSON catalog of technologies, displays each one as a card, and lets visitors add selections to a personal stack.",
      "Each card shows the technology's category, difficulty, and rating. The stack panel keeps a running count, prevents duplicates, and supports removing one item or clearing the whole selection.",
    ],
    problem:
      "Choosing a set of tools can be overwhelming when every option looks appealing. DevStack turns that decision into a small, visual exercise: browse the catalog, compare the details, and keep only the technologies that belong in your stack.",
    features: [
      "Technology catalog loaded from a local JSON file",
      "Cards showing category, difficulty, rating, and badge",
      "Add-to-stack action with duplicate prevention",
      "Remove individual technologies or clear the entire stack",
      "Selected count and empty-state messaging",
      "Toast feedback for stack changes",
      "Suspense loading fallback while data is prepared",
      "Responsive card grid and stack sidebar",
    ],
    challenges: [
      {
        title: "Using Suspense with a fetched promise",
        description:
          "The app starts loading the JSON data and passes the promise into a component that reads it with React's use API. A Suspense fallback covers the short loading period.",
      },
      {
        title: "Keeping two panels in sync",
        description:
          "The selected stack state lives in a parent component and is passed to both the technology cards and the stack sidebar, so adding or removing an item updates both views immediately.",
      },
      {
        title: "Preventing duplicate selections",
        description:
          "Each card checks whether its technology is already in the selected list before adding it. The add handler returns early when the item is present.",
      },
      {
        title: "Building a usable four-column layout",
        description:
          "The main layout combines a three-column card grid with a one-column stack panel on large screens, then stacks the panels on smaller screens.",
      },
    ],
    improvements: [
      "Persist the selected stack in localStorage or a shareable URL.",
      "Add search and filtering by category or difficulty.",
      "Add unit tests for duplicate prevention and stack removal.",
      "Review keyboard flow and focus states across the card actions.",
    ],
    limitation:
      "The selected stack is kept in memory only, so it resets on a full page refresh.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  return projects[(currentIndex + 1) % projects.length];
}

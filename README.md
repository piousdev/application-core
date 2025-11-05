# Skyll Platform - Technical Documentation

## Executive Summary

Skyll is a creative agency that provides:
- Creative services (branding, content creation, digital media)
- Web development (websites, web applications)
- Software development (mobile apps, custom software solutions)

This platform is **Skyll's internal operations system** for managing client relationships, tracking projects, handling service requests, and delivering work. This is NOT a multi-tenant SaaS product - it's Skyll's core business application.

**Scale Target**: 1M+ users globally across Africa, Europe, Americas, and Asia

---

## What We're Building

A web application that serves as the central hub for:

1. **Client relationship management** - Track clients, their projects, and subscriptions
2. **Project status tracking** - Link clients to their projects (built in separate codebases)
3. **Service request system** - Handle intakes, changes, bugs, and support tickets
4. **Client communication** - Messaging and file sharing between Skyll team and clients
5. **Subscription & billing** - Manage maintenance plans and invoicing
6. **File delivery** - Share deliverables and project assets securely

**Key Architecture Principle**: Projects (actual websites/apps) are built in isolated repositories. This platform only **references** those projects by name and ID, allowing clients to manage requests and communication.

---

## Core Features

### 1. Project Management

**What it does:**
- Links clients to their projects (web apps, mobile apps, websites, creative work)
- Projects are NOT built inside this app - they're built separately and referenced here
- Tracks project status and lifecycle
- Projects enter the system AFTER contract signing

**User Actions:**
- View linked projects and their current status
- See project milestones and details
- Access project-specific communication and files

**Project Entry Point**: After contract is signed, admin creates client account and links them to project(s)

---

### 2. Client Portal

**What clients can do:**
- View all their projects in one dashboard
- Submit **project intake requests** (initiate new project or request changes to existing projects)
- Submit **bug reports** for software projects
- Submit **incident tickets** for urgent issues
- Submit **general support tickets**
- Provide **feedback** on deliverables (structured forms)
- Comment on projects and milestones
- View and download files shared by Skyll
- View and pay invoices
- Manage their subscription/maintenance plan

**Visibility**: Clients only see their own projects and data

---

### 3. Content Delivery

**File Types Supported:**
- Invoices (PDF)
- Images (for bug reports, design deliverables, screenshots)
- Documents (PDF, Excel, Word, text files)
- Small files relevant to project communication

**Delivery Process:**
- Skyll team uploads files to specific projects or tickets
- Clients receive notification (in-app + email)
- Clients can preview (in-browser) or download files
- Access is scoped to client's projects only

**Note**: Large deliverables (full codebases, video files, design source files) may be delivered through external means and referenced here

---

### 4. Invoicing & Payments

**Invoice Creation:**
- Created by Skyll admin or authorized team members
- Based on subscription tier, project completion, or custom billing
- Generated as PDF with standard invoice information

**Client Actions:**
- View invoice details
- Download invoice PDF
- Pay invoice online (payment processing integrated)
- View payment history

**Payment Processing**: Integrated via Polar (payment gateway)

**Access Control**:
- Admin: Full invoice management
- Authorized team members: Can edit invoices (excluding admin-only functions)
- Clients: View and pay only

---

### 5. Team Collaboration

**Internal Communication** (Skyll team only):
- Assign tickets to team members
- Update project status
- Internal notes on client accounts (not visible to clients)
- Task coordination

**Client Communication**:
- Messaging between client and Skyll team (ticket-based or project-based chat)
- File sharing in conversations
- Status updates sent to clients

**Real-Time Features:**
- Instant notifications for new tickets/messages
- Live status updates when team makes changes
- Real-time chat for active conversations

**No Collaboration Between**: Skyll team does NOT collaborate with clients in real-time on creative/technical work - this system is for communication and project management only.

---

## Client Types & Permissions

Clients are categorized by service type and invited accordingly. Different invitation links create different client types.

### Client Type A: Creative Services
**Products**: Branding, content creation, digital media, design work

**Can Do:**
- Submit creative briefs (project intakes)
- Review and provide feedback on creative deliverables
- View project milestones
- Submit general support tickets
- View and pay invoices

**Cannot Do:**
- Submit bug reports (no software to debug)
- Request maintenance (creative work is delivered, not maintained)

---

### Client Type B: Software Services
**Products**: Web applications, mobile apps, websites

**Can Do:**
- Submit project intake requests (new features, enhancements)
- Submit bug reports and incident tickets
- Request changes to existing software
- Access maintenance services (requires subscription)
- View project status and technical documentation
- View and pay invoices

**Cannot Do:**
- Submit creative briefs (unless also Type C)

**Subscription**: Eligible for maintenance plans (see Subscription System below)

---

### Client Type C: Full Service
**Products**: Creative + Software (e.g., brand identity + website, content + app)

**Can Do:**
- Everything from Type A + Type B
- May have multiple linked projects (one creative, one technical)
- Access both creative and technical support

---

### One-Time Project Clients
**Products**: Single project with no ongoing relationship

**Access**:
- Invitation-based account with limited duration
- Can view project status and deliverables
- Can submit feedback during project
- No subscription access (not eligible for maintenance)
- Account may expire after project delivery + feedback period

**Entry**: Created via special invitation link that marks them as "one-time"

---

### Multi-User & Multi-Project Support
- **One company can have multiple users** (e.g., CEO, CTO, Marketing Director all have accounts)
- **One user can have multiple projects** (e.g., client has both mobile app and website)
- **Permission inheritance**: Company admin can manage other users from their organization

---

## Subscription & Credit System

**Combined Model**: Tier-based subscriptions + Credit/Points system

### Subscription Tiers

**Starter Tier** (Small clients)
- 10 support tickets per month
- 48-hour response time
- 20 credits per month
- Email support only
- Standard SLA

**Professional Tier** (Medium clients)
- 30 support tickets per month
- 24-hour response time
- 50 credits per month
- Email + priority support
- Enhanced SLA
- 1 emergency incident per month (4-hour response)

**Scale Tier** (Large/Enterprise clients)
- Unlimited support tickets
- 4-hour response time (12-hour for non-critical)
- 150 credits per month
- Email + phone + Slack channel
- Premium SLA
- Unlimited emergency incidents
- Dedicated account manager

### Credit System

Credits are used to "purchase" work beyond basic support:

**Credit Costs**:
- Bug fix (small): 5 credits
- Bug fix (medium): 10 credits
- Bug fix (critical): 20 credits
- Small feature request: 25 credits
- Medium feature request: 50 credits
- Large feature request: 100 credits
- UI/UX change (minor): 15 credits
- UI/UX change (major): 40 credits
- Content update: 5 credits
- Performance optimization: 30 credits

**Credit Rules**:
- Unused credits roll over for 3 months, then expire
- Additional credit packs can be purchased ($X per 10 credits)
- Credits are per-project (if client has 2 projects, credits are separate)
- Credit costs displayed before client submits request

**Support Ticket vs Credit Request**:
- **Support tickets** (free within monthly limit): Questions, guidance, account help, minor issues
- **Credit requests**: Actual work to be done (fixes, changes, new features)

---

## Internal Team Roles & Permissions

### Creative Team

**Creative Director**
- Approves all creative deliverables
- Assigns creative projects to designers/creators
- Reviews client feedback and determines revisions
- Can view all creative projects
- Cannot access technical/code-related projects

**Designers**
- Executes assigned creative work
- Uploads deliverables to client projects
- Responds to creative feedback
- Can view only assigned creative projects

**Content Creators** (Photographers, Videographers, Writers)
- Produces content assets
- Uploads content to projects
- Can view only assigned projects

---

### Technical Team

**Engineering Lead**
- Technical architecture decisions
- Code review and quality assurance
- Assigns development work
- Can view all software projects
- Cannot access creative-only projects

**Developers**
- Builds websites, web apps, mobile apps
- Fixes bugs and implements features
- Updates project status in platform
- Can view only assigned projects

**DevOps Engineer**
- Deploys applications
- Monitors production systems
- Handles infrastructure incidents
- Can view all software projects for monitoring

---

### Operations Team

**Admin** (Owner/C-Level)
- Full access to everything
- User management (create/delete accounts)
- Billing and invoice management
- Subscription management
- Can override any permission
- Views all reports and analytics

**Project Manager**
- Coordinates projects across creative and technical teams
- Primary client communication point
- Updates project milestones and status
- Assigns tickets to team members
- Can view all assigned projects (creative + technical)
- Cannot modify billing or user accounts

**Account Manager**
- Manages client relationships
- Upsells services and subscription upgrades
- Monitors client satisfaction
- Can view client profiles, subscription status, project lists
- Cannot access project files or technical details

**Admin Staff** (Operations Assistant)
- Invoice generation and tracking
- Client onboarding (creates accounts from contracts)
- General administrative tasks
- Limited project visibility (can see status, cannot see details)

---

## Architecture: Offline vs Real-Time

### Offline Access (via IndexedDB Persistence)

**What Works Offline:**
- View project lists and status (cached data)
- Read ticket history and conversations
- View client contact information
- Download previously loaded files
- View past invoices
- Browse cached data from previous sessions

**Who Benefits:**
- Team members traveling between meetings
- Clients in areas with unstable internet (Africa, rural areas)
- Quick reference without loading times

**Limitation**: Users **cannot create or edit** while offline - only view cached data. Actions queue until online.

---

### Real-Time Updates (via Socket.io)

**What Updates in Real-Time:**
- New ticket submitted → Assigned team member notified instantly
- Project status changed → Client dashboard updates immediately
- New message in chat → Both parties see it live (no refresh needed)
- File uploaded → Recipient gets instant notification
- Invoice paid → Accounting team sees payment confirmation
- Ticket assigned to you → Instant notification
- Credit balance updated → Client sees new balance immediately

**Who Benefits:**
- Clients expect fast responses for paid maintenance
- Team members need to react quickly to urgent tickets
- Reduces email dependency
- Builds trust through responsiveness

**Technical Flow:**
```
Client submits bug report 
→ Socket.io emits event 
→ Server saves to database 
→ Server emits to assigned developer's socket 
→ Developer gets instant notification 
→ Developer updates status 
→ Client sees status change in real-time
```

---

### Why This Hybrid Approach?

**Offline capability**: Handles poor connectivity in global user base (Africa, rural areas, mobile users)

**Real-time capability**: Provides modern, responsive UX that clients expect from paid services

**Last-Write-Wins Conflict Resolution**: If two users edit same data offline and sync later, most recent change wins (simple, predictable)

---

## Technology Stack

### Frontend Framework

**Next.js 14+ (App Router)**
- **What**: React framework with server-side rendering and routing
- **Why**:
    - SEO-friendly for public marketing pages
    - Built-in API routes (no separate backend needed initially)
    - Edge-ready for global performance (important for international users)
    - App Router = server components = faster initial loads
    - Industry standard = easier to hire developers
- **Learn More**: https://nextjs.org/docs

---

**TypeScript**
- **What**: JavaScript with static typing
- **Why**:
    - Catches bugs at compile-time, not runtime
    - Better IDE autocomplete and refactoring
    - Self-documenting code (types explain data structure)
    - Reduces production bugs (critical for paid maintenance platform)
    - Team scaling = types enforce consistent code patterns
- **Learn More**: https://www.typescriptlang.org/docs

---

### UI & Styling

**shadcn/ui**
- **What**: Copy-paste React components built on Radix UI
- **Why**:
    - NOT a dependency (you own the code - can customize anything)
    - Accessible by default (WCAG compliance)
    - Consistent design system without learning curve
    - Tailwind-based = matches your existing preferences
    - No bundle size bloat (only include components you use)
- **Learn More**: https://ui.shadcn.com

---

**Tailwind CSS**
- **What**: Utility-first CSS framework
- **Why**:
    - Rapid UI development (no switching between files)
    - Small bundle size (purges unused CSS)
    - Consistent spacing/colors via design tokens
    - Responsive design with mobile-first utilities
    - Industry standard = easier onboarding for designers/devs
- **Learn More**: https://tailwindcss.com/docs

---

### State Management

**Zustand**
- **What**: Lightweight state management library
- **Why**:
    - Simple API (less boilerplate than Redux)
    - No Context API performance issues
    - Works seamlessly with React Server Components
    - Small bundle size (~1KB)
    - Easy to persist state to localStorage/IndexedDB
    - Perfect for user preferences, UI state, cached data
- **Learn More**: https://zustand-demo.pmnd.rs

---

**TanStack Query (React Query)**
- **What**: Data fetching and caching library
- **Why**:
    - **Core reason**: Built-in offline persistence (saves to IndexedDB automatically)
    - Automatic background refetching (stale data updates silently)
    - Optimistic updates (UI feels instant even when syncing)
    - Request deduplication (multiple components request same data = 1 API call)
    - Handles loading/error states declaratively
    - Perfect for your offline + real-time hybrid architecture
- **Learn More**: https://tanstack.com/query/latest/docs/react/overview

---

### Forms & Validation

**React Hook Form**
- **What**: Performant form library with minimal re-renders
- **Why**:
    - Best performance for large forms (uncontrolled inputs)
    - Built-in validation
    - Integrates with Zod for schema validation
    - Small bundle size
    - Handles complex forms (ticket submission, intake forms, invoice creation)
- **Learn More**: https://react-hook-form.com

---

**Zod**
- **What**: TypeScript-first schema validation
- **Why**:
    - **Critical**: Share validation between client AND server (same schema, no duplication)
    - Type inference (write schema once, get TypeScript types free)
    - Runtime validation (catches bad API data)
    - Parse API responses safely
    - Prevents client/server validation drift
    - Used everywhere: forms, API inputs, database queries, environment variables
- **Learn More**: https://zod.dev

---

### Database & ORM

**Neon (Serverless Postgres)**
- **What**: Managed PostgreSQL database with autoscaling
- **Why**:
    - **Zero maintenance**: No server management, backups automatic
    - Autoscaling: Scales to zero when idle = cost-effective
    - Generous free tier for development
    - Standard Postgres = no vendor lock-in (can migrate easily)
    - Branching databases (create copy for testing)
    - Connection pooling built-in
    - Perfect for your "low maintenance" philosophy
- **Learn More**: https://neon.tech/docs

---

**Drizzle ORM**
- **What**: TypeScript ORM for SQL databases
- **Why**:
    - Type-safe queries (catches SQL errors at compile-time)
    - Lightweight (no heavy runtime)
    - SQL-like syntax (easier to optimize queries)
    - Great migration system
    - Integrates with Neon perfectly
    - Better performance than Prisma for complex queries
- **Learn More**: https://orm.drizzle.team/docs/overview

---

### Authentication

**BetterAuth**
- **What**: Modern authentication library for TypeScript
- **Why**:
    - API-driven (works with web + mobile + desktop from same backend)
    - Built-in session management
    - Social login support (Google, GitHub, etc.)
    - Role-based access control (RBAC)
    - Invitation system (perfect for your invite-based client onboarding)
    - Email verification flows
    - Password reset flows
    - TypeScript-first = type-safe auth
- **Learn More**: https://www.better-auth.com/docs

---

### Real-Time Communication

**Socket.io**
- **What**: Real-time bidirectional event-based communication
- **Why**:
    - **Core reason**: Reliable WebSocket with fallbacks (works even with corporate proxies)
    - Auto-reconnection (handles poor connectivity automatically)
    - Room-based messaging (isolate client conversations)
    - Broadcast to specific users/roles
    - Binary data support (file uploads can use same connection)
    - Battle-tested (used by Microsoft Teams, Trello, etc.)
    - Works with Next.js API routes
- **Learn More**: https://socket.io/docs/v4

---

### Background Jobs & Queues

**Bull**
- **What**: Redis-based queue for Node.js
- **Why**:
    - Reliable job processing (email sending, file processing)
    - Retry failed jobs automatically
    - Schedule recurring jobs (invoice generation, credit expiry)
    - Priority queues (emergency tickets processed first)
    - Job progress tracking (show upload progress to clients)
    - Prevents blocking API requests (long tasks run in background)
- **Learn More**: https://github.com/OptimalBits/bull

---

**Upstash Redis**
- **What**: Serverless Redis with REST API
- **Why**:
    - **Zero maintenance**: Managed service
    - Generous free tier
    - REST API = works with serverless (no persistent connections)
    - Used for: Bull queues, Socket.io pub/sub, session storage, rate limiting
    - Pay per request (cost-effective for your scale)
- **Learn More**: https://docs.upstash.com/redis

---

### File Storage

**Cloudflare R2**
- **What**: S3-compatible object storage
- **Why**:
    - **Zero egress fees** (huge cost savings at scale)
    - S3-compatible (can migrate from/to S3 easily)
    - Global CDN included (fast downloads worldwide)
    - Cheap storage ($0.015/GB/month)
    - Presigned URLs for secure uploads/downloads
    - Perfect for deliverables, invoices, bug report screenshots
- **Learn More**: https://developers.cloudflare.com/r2

---

**Cloudflare CDN**
- **What**: Global content delivery network
- **Why**:
    - Free tier includes CDN
    - 300+ data centers worldwide (fast for Africa, Asia, Americas, Europe)
    - Caches static assets close to users
    - DDoS protection included
    - Integrates seamlessly with R2
- **Learn More**: https://developers.cloudflare.com/cache

---

### Email

**Resend**
- **What**: Email API for developers
- **Why**:
    - Simple API (send emails in 3 lines of code)
    - React email templates (write emails in JSX)
    - High deliverability rates
    - Detailed analytics (open rates, click rates)
    - Reasonable pricing ($20/month for 10k emails)
    - Used for: Invoice emails, ticket notifications, password resets, status updates
- **Learn More**: https://resend.com/docs

---

### Payments & Invoicing

**Polar**
- **What**: Payment platform for developers
- **Why**:
    - Handles subscriptions + one-time payments
    - Invoice generation built-in
    - Webhook system for payment events
    - Supports multiple currencies (important for global clients)
    - Developer-friendly API
    - Lower fees than Stripe for your use case
- **Learn More**: https://docs.polar.sh

---

### Monitoring & Error Tracking

**Sentry**
- **What**: Application monitoring and error tracking
- **Why**:
    - Catches errors before clients report them
    - Source map support (see exact line of code that failed)
    - User context (know which client experienced error)
    - Performance monitoring (find slow API routes)
    - Integrates with Next.js automatically
    - Critical for paid maintenance platform (you need to know when things break)
- **Learn More**: https://docs.sentry.io

---

**PostHog**
- **What**: Product analytics and feature flags
- **Why**:
    - Track user behavior (which features are used most?)
    - A/B testing (test new UI changes on subset of users)
    - Feature flags (turn features on/off without deploying)
    - Session replay (watch user sessions to debug issues)
    - Privacy-friendly (self-hostable if needed)
    - Helps optimize platform based on real usage data
- **Learn More**: https://posthog.com/docs

---

### Testing

**Vitest**
- **What**: Fast unit testing framework
- **Why**:
    - Vite-powered = extremely fast
    - Compatible with Jest (same API)
    - Built-in TypeScript support
    - Works with React components
    - Used for: Testing utility functions, validation schemas, business logic
- **Learn More**: https://vitest.dev

---

**Playwright**
- **What**: End-to-end testing framework
- **Why**:
    - Tests real user flows (login → create ticket → submit)
    - Runs in real browsers (Chrome, Firefox, Safari)
    - Auto-waits for elements (no flaky tests)
    - Can test file uploads, payments, real-time features
    - Critical for platform where bugs affect paying clients
- **Learn More**: https://playwright.dev

---

**k6**
- **What**: Load testing tool
- **Why**:
    - Tests platform under high traffic (can it handle 1M users?)
    - Written in JavaScript (easy for web devs)
    - Tests API performance, database queries, real-time connections
    - Finds bottlenecks before they affect clients
    - Important for subscription platform (downtime = lost revenue)
- **Learn More**: https://k6.io/docs

---

### Hosting

**Fly.io**
- **What**: Global application platform
- **Why**:
    - Deploy close to users (data centers in Africa, Europe, Asia, Americas)
    - Auto-scaling (handles traffic spikes)
    - WebSocket support (needed for Socket.io)
    - Simple deploys (flyctl deploy)
    - Free tier for testing
    - Better than Vercel for Socket.io (Vercel's serverless doesn't support long-lived connections)
- **Learn More**: https://fly.io/docs

---

### PWA Support

**next-pwa**
- **What**: Progressive Web App plugin for Next.js
- **Why**:
    - Enables offline mode (service worker caching)
    - Install on mobile home screen (no app store needed)
    - Background sync (queues actions when offline, syncs when online)
    - Push notifications (notify clients of updates)
    - Bridges gap between web and mobile experience
- **Learn More**: https://github.com/shadowwalker/next-pwa

---

### Package Manager

**pnpm**
- **What**: Fast, disk-efficient package manager
- **Why**:
    - **Saves disk space**: Shares packages between projects (symlinks)
    - Faster installs than npm/yarn
    - Strict dependency resolution (prevents phantom dependencies)
    - Built-in monorepo support (if you split web/mobile later)
    - Lower memory usage
- **Learn More**: https://pnpm.io

---

## Key Technical Decisions Explained

### Why Serverless Database (Neon)?
Traditional databases require: server provisioning, security patches, backups, scaling planning, monitoring. With 1M+ users target, you'd need database admin expertise. Neon handles all this, scales automatically, and costs less at your scale. Aligns with "low maintenance" philosophy.

### Why Socket.io Over WebSockets?
Raw WebSockets break with corporate proxies, require manual reconnection logic, and don't support rooms/namespaces. Socket.io handles all edge cases, has built-in fallbacks, and is battle-tested. Critical for clients in various network conditions globally.

### Why TanStack Query Over Redux?
Redux requires significant boilerplate and doesn't handle server state well. TanStack Query is built specifically for API data, handles caching automatically, and has built-in offline support via persistence plugins. Perfect for your offline + real-time architecture.

### Why Cloudflare R2 Over AWS S3?
S3 charges for egress (data transfer out). With deliverable downloads and global users, egress costs would be significant. R2 has zero egress fees and includes CDN. At scale, this saves thousands monthly.

### Why BetterAuth Over NextAuth?
NextAuth is tightly coupled to Next.js. You mentioned future mobile (Expo) and desktop (Tauri) plans. BetterAuth is API-driven, so same auth backend works for all platforms. Also has built-in invitation system perfect for your invite-based client onboarding.

### Why Drizzle Over Prisma?
Prisma has large runtime, slower queries, and migration issues at scale. Drizzle is lightweight, generates SQL you can optimize, and has better TypeScript inference. For complex queries (project reports, analytics), Drizzle performs significantly better.

---

## Outstanding Questions (TBD)

Before starting development, we need to define:

1. **Chat/Messaging Implementation**
    - Ticket-based comments only (like GitHub issues)?
    - Full messaging system (client can message Skyll anytime)?
    - File sharing within chat?
    - Message read receipts?

2. **File Preview Capabilities**
    - In-browser preview for images/PDFs?
    - Video player for content?
    - Or download-only for all files?

3. **Notification System Details**
    - Email notifications only?
    - Email + in-app notifications?
    - SMS for urgent tickets (emergency tier)?
    - Push notifications (PWA)?

4. **Project Stage Workflow**
    - What are the actual stages? (e.g., "Contract Signed" → "In Development" → "In Review" → "Delivered" → "Maintenance")
    - Who can change stages?
    - Are stages different for creative vs software projects?

5. **Client Onboarding Automation**
    - Manual process (admin creates account after contract)?
    - Semi-automated (contract triggers email invite)?
    - Fully automated (client signs contract online → account created)?

6. **Credit System Pricing**
    - How much does 1 credit cost in USD?
    - What's the pricing for credit pack purchases?
    - Do credits have monetary value for accounting purposes?

7. **Reporting & Analytics Requirements**
    - What metrics does Skyll team need to track?
    - Client satisfaction scores?
    - Revenue reports?
    - Team utilization dashboards?

---

## Development Approach

### Phase 1: Core Infrastructure
- Authentication system (BetterAuth + invitation flow)
- Database schema (Drizzle + Neon)
- Basic UI shell (Next.js + shadcn/ui + Tailwind)
- File upload/download (R2)

### Phase 2: Client Portal
- Project viewing
- Ticket submission (intakes, bugs, support)
- File viewing/downloading
- Basic messaging

### Phase 3: Team Portal
- Ticket management
- Project status updates
- Client management
- Assignment system

### Phase 4: Billing & Subscriptions
- Invoice generation
- Payment processing (Polar)
- Subscription management
- Credit system

### Phase 5: Real-Time & Offline
- Socket.io integration
- TanStack Query persistence
- PWA setup (next-pwa)
- Optimistic updates

### Phase 6: Polish & Scale
- Monitoring (Sentry + PostHog)
- Performance optimization
- Load testing (k6)
- E2E tests (Playwright)

---

## Success Metrics

**For Clients:**
- Time to resolve tickets (< 24hrs for Professional tier)
- Invoice payment time (< 7 days on average)
- Platform uptime (> 99.9%)
- File download success rate (> 99%)

**For Skyll:**
- Reduce email support volume (move to platform)
- Increase subscription conversion rate
- Track team utilization (optimize resource allocation)
- Identify high-value clients (upsell opportunities)

**Technical:**
- API response time (< 200ms p95)
- Real-time message delivery (< 100ms)
- Offline data access (100% cached data available)
- Zero data loss on sync conflicts

---

## Next Steps

1. **Finalize TBD items** (answer outstanding questions above)
2. **Design database schema** (Drizzle schema based on features)
3. **Set up development environment** (Next.js + all dependencies)
4. **Create wireframes** (UI/UX for key flows)
5. **Build MVP** (Phase 1 + core of Phase 2)

---

## Notes for Developers & AI Agents

- This platform is the **operational core of Skyll's business** - prioritize reliability over features
- All client data is sensitive - implement proper access controls at every layer
- Global user base means: test on slow connections, handle timezones correctly, support multiple currencies
- This is a **paid service** - downtime directly impacts revenue
- Code quality matters: this will be maintained for years and expanded with new features
- TypeScript types are mandatory - no `any` types except in edge cases
- All API routes must have Zod validation
- All database queries must use Drizzle (no raw SQL without type safety)
- Real-time features must have offline fallbacks
- Every feature must have error tracking (Sentry)
- Critical user actions must have optimistic updates (instant UI feedback)

---

**Document Version**: 1.0  
**Last Updated**: Wednesday, November 5, 2025. 
**Maintained By**: Skyll Development Team
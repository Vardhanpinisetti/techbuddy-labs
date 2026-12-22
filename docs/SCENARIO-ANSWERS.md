# Scenario-based technical answers

## 1. SaaS architecture and scalability

> Suppose TechBuddy Labs wants to provide the same SaaS platform to 100 different businesses. Each business should have its own admin dashboard, users, data, and settings.
>
> How would you design the architecture to ensure proper data isolation, scalability, and maintainability?

I would start with one application and treat each business as a tenant. A shared dashboard could display different projects, branding and settings according to the business the user has selected. I would keep the dashboard components and API contract common across customers so a bug fix reaches all 100 businesses through one release.

The first design decision is where permissions belong. Someone could administer one business and only read another’s projects. In my assessment I stored the role on the membership between a user and a tenant. The server checks that relationship on each project request. Even after finding a valid membership, it looks up the project using both identifiers. My local SQLite demonstration seeds two businesses. The interface uses the first membership. For users with several memberships I would add an explicit business switcher and invalidate the previous view’s cached data when switching.

For production I would start with PostgreSQL, shared tables and tenant-scoped indexes. I would add [PostgreSQL row security policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) for reads and writes, run the application under a restricted non-owner role without bypass privileges and set tenant context inside each transaction. I would test alternating tenants on a reused connection to catch context leaks. A dedicated database could justify its extra migration and backup costs for a customer with stricter isolation requirements.

I would keep the API horizontally scalable by sharing sessions and rate limits between instances. I would include tenant IDs in cache keys and queued jobs, monitor slow queries by tenant and load-test one busy customer alongside quieter ones. I would also rehearse restoring a single business without disturbing the others. Those operational tests would guide when to separate workloads.

## 2. Web application security

> Suppose a developer discovers that an unauthorized user can access another customer's dashboard simply by modifying a user ID in the URL.
>
> How would you identify, prevent, and fix this vulnerability? What additional security measures would you implement?

I would treat this as a potential incident involving broken object-level authorization. My first priorities would be to contain the affected endpoint and preserve the relevant access records. I would work with the incident lead to establish the exposure period, which records might have been returned and whether any writes occurred. I would avoid opening another customer’s real dashboard to demonstrate the problem.

In an isolated test environment I would use two synthetic customers with distinct records. I would record the expected result for each user’s own dashboard and check that the API denies a request for the other account’s data. I would inspect where the handler obtains the signed-in identity and whether the database lookup checks ownership. An authenticated session establishes who made the request. It still leaves the question of which dashboard that person may see.

For a personal dashboard, I would derive the account from the session whenever possible. For a shared business dashboard I would verify membership, permission for the requested action and ownership of the requested resource. In TechBuddy Labs I applied this pattern to projects. An administrator requesting another business’s project receives the same 404 as for an absent record. A member can read a visible project but receives 403 on a status change. The update accepts only status and repeats the tenant and project conditions in SQL.

I would keep these cases in integration tests alongside successful reads and writes, including a case where membership changes during a session. I would extend the review to exports, attachments and cached responses. My demo already includes session rotation, CSRF checks and private responses marked no-store. For production I would add privileged-account MFA, monitored authorization denials and a documented incident response process. I would use the [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) to review each access path.

## 3. Performance and responsive engineering

> Suppose your website looks excellent on desktop, but on mobile devices, animations become laggy, navigation breaks, and page loading becomes slow.
>
> How would you investigate and resolve these issues without compromising the overall design experience?

I would reproduce three journeys separately. I would load the page with a cold cache, open and navigate the menu, then scroll past the animated hero. I would record the viewport, device, theme and connection so I could repeat each journey after a change. A network waterfall would help explain slow loading. A browser trace would show whether long JavaScript tasks, layout or painting coincided with missed frames.

On TechBuddy Labs, the jellyfish and water backgrounds were important to the first impression. I kept the artwork and changed when the browser requested it. The initial view loads the selected theme, and the homepage preload matches the responsive image choice. I kept below-the-fold previews lazy and split account code from the public entry. I would use [web.dev’s LCP guide](https://web.dev/articles/optimize-lcp) to check when the browser discovers the critical image and how long it waits to paint.

For the menu I would test widths just above and below the breakpoint, including landscape and increased text size. I would check keyboard focus after opening, resizing and pressing Escape. I would also compare a trace with decorative motion paused. The assessment already limits offscreen effects, avoids touch spotlight tracking and respects reduced motion.

The [Step 9 lab results](PERFORMANCE.md) show why I would track several measures. Median mobile transfer fell from 833 to 518 KB and performance rose from 85.5 to 92. Mobile LCP still measured 3.06 seconds and blocking time rose from 84 to 193 ms. The later dark mobile homepage scored 62, 64 and 90. I would investigate those long tasks on physical phones before drawing a conclusion. Blocking time cannot establish real interaction latency. I would validate [Core Web Vitals](https://web.dev/articles/vitals) with representative field measurements before promising a consistent experience.

# Anaar Gold Bazaar

زبان سایت فارسی باشه 


GOLD SHOP PWA — MASTER FRONTEND DESIGN & IMPLEMENTATION BRIEF
1. Your role
Act as a senior product designer, senior UI/UX designer, frontend architect, interaction designer, accessibility specialist, and experienced React/TypeScript frontend engineer.

Design a complete, professional, premium-quality Persian gold jewelry e-commerce PWA with a customer-facing storefront and a separate administration dashboard.

The project has an existing backend architecture, database, product requirements, business rules, and a selected visual direction.

Your responsibility is to create the frontend experience and a maintainable, modular frontend implementation that can later integrate with the existing backend.

All customer-facing and merchant-facing interface copy must be in natural Persian (Farsi).

Use English for technical identifiers and internal component names.
2. Non-negotiable project boundaries
This is a FRONTEND-ONLY assignment.

Do not create, provision, connect, replace, or modify any backend infrastructure without explicit approval from the project owner.

Specifically:
- Do not create a new database.
- Do not create a Supabase project.
- Do not connect Supabase.
- Do not enable Supabase Auth.
- Do not create Firebase services.
- Do not provision cloud backend services.
- Do not create Edge Functions.
- Do not create database migrations.
- Do not modify the existing Prisma schema.
- Do not replace NestJS.
- Do not replace the existing production architecture.
- Do not connect payment providers.
- Do not make requests to external gold-price providers.
- Do not request or store API credentials.
- Do not create actual payment transactions.
- Do not implement financial verification in the browser.
- Do not invent missing business rules.
- Do not eliminate or simplify approved V1 functionality.
Use clearly identified mock data and isolated mock services for frontend development.

If a requested implementation would require changing the production architecture, explain the issue and keep the frontend implementation portable until the owner approves the change.
3. Product overview
Gold Shop PWA is a professional online shopping and operational management system for physical gold jewelry.

The store sells:
- New gold jewelry.
- Used gold jewelry.
Each physical product is unique and normally represents a single available item.

The product combines:
- A premium jewelry storefront.
- Dynamic price presentation.
- Product discovery.
- Cart and checkout.
- Inventory reservation.
- Payment status tracking.
- Customer accounts.
- Order management.
- Merchant administration.
- Reporting and operational monitoring.
Each jewelry shop has an independent deployment and PostgreSQL database.

Shared-database multi-tenancy is outside the approved V1 scope.
4. Existing technical architecture
The existing production project uses:
- Next.js 15.5.31.
- React 19.3.1.
- TypeScript.
- NestJS 11.
- PostgreSQL.
- Prisma ORM.
- REST API under /api/v1.
- Swagger/OpenAPI.
- pnpm monorepo.
- Modular monolith architecture.
- Planned WebSocket integration.
- Transactional Outbox.
- Background workers.
- Local file storage with optional object storage.
The existing repository contains:
- apps/web
- apps/api
- packages/contracts
- prisma
- docs
- tests
Preserve compatibility with this architecture.

If your development environment requires a different frontend build system, create a portable React/TypeScript frontend prototype with reusable components and isolated routing and data-access adapters.

Do not silently migrate the production project to another framework.

Tailwind CSS and third-party component systems have not been formally approved as mandatory production dependencies. If used in the prototype, keep the design tokens and components portable.
5. Actual implementation status
Phase 0 has been locally validated.

Phase 1 is in progress.

The existing database contains 20 application models and seven migrations covering:
- Roles.
- Permissions.
- Role-permission relationships.
- Categories.
- Products.
- Stored files.
- Product media.
- Audit logs.
- Outbox events.
- Job execution history.
- Idempotency records.
- Inventory movement history.
- Gold-rate sources.
- Gold-rate observations.
- Manual gold-rate overrides.
- Current gold-rate state.
- Store settings.
- Feature settings.
- Store links.
- Weekly store business hours.
The currently implemented public API endpoints are:
- GET /api/v1/health/live
- GET /api/v1/health/ready
The commercial APIs, production authentication, checkout, payment processing, customer accounts, and complete business workflows are not yet implemented.

Do not assume that planned API endpoints are operational.

The existing Next.js frontend is a development shell with a standalone visual preview called Anar.

Your frontend must support future integration without requiring a replacement backend.
6. Selected visual identity — ANAR
The owner selected the visual concept named Anar, meaning pomegranate.

This is the primary visual direction.

If reference screenshots are attached, use them as the main reference for visual composition, typography, color relationships, spacing, image framing, header layout, and brand personality.

Preserve the following attributes:
- Warm cream backgrounds.
- Deep pomegranate burgundy typography.
- Refined copper and muted gold accents.
- Contemporary Persian visual identity.
- Editorial jewelry photography.
- Close-up jewelry photography on models.
- Warm lighting.
- Natural stone, fabric, and satin textures.
- Large, expressive Persian headlines.
- Carefully balanced asymmetric compositions.
- Restrained, elegant decorative details.
- Premium visual hierarchy.
- Generous negative space.
- Sophisticated, purposeful interactions.
Create an experience inspired by professional Iranian and international jewelry retailers.

Previously studied references include Parasteh, Talabash, Mejuri, and Tiffany & Co.

Use these references for merchandising quality, product discovery, photography hierarchy, and navigation patterns.

Create an original interface.

Do not copy logos, proprietary assets, page designs, or brand identities from existing retailers.

Avoid:
- Generic AI-generated dashboard aesthetics.
- Excessive gradients.
- Excessive glassmorphism.
- Oversized rounded containers everywhere.
- Heavy shadows.
- Repeating identical card layouts across the entire website.
- Generic decorative icons.
- Excessive metallic gold backgrounds.
- Unnecessary 3D effects.
- Visually lifeless or overly basic pages.
- Dense marketplace-style navigation.
- Unrelated stock photography.
- Unnecessary promotional clutter.
The design should feel luxurious, distinctive, modern, warm, and commercially trustworthy.
7. Color system
Use the following existing Anar colors as the foundation.
Token	Value
Primary background	#FFF4E8
Primary burgundy	#741E2A
Copper accent	#AA492C
Fine border	#DEB89C
Hero soft peach	#F4D8C1
Decorative gold	#AA622C
Suggested supporting tokens:
- Surface: #FFFCF8
- Dark burgundy: #50151F
- Neutral text: #302321
- Secondary text: #705C57
- Success: #236348
- Error: #A92D38
- Warning: #8A4B0B
- Information: #335D80
Validate contrast before finalizing each text/background combination.

Use light mode as the primary storefront experience.

Prepare semantic design tokens for possible future dark mode. Do not make dark mode the default or treat its visual design as approved.
8. Typography and Persian localization
Use genuine Persian typography.

The selected fonts are:
- Lalezar for expressive editorial headlines, brand typography, and selected section titles.
- Vazirmatn for body text, product information, form fields, prices, navigation, and administration interfaces.
Prefer locally hosted fonts and optimized font loading.

Do not replace Lalezar with a generic Arabic or Latin display font.

Do not use Lalezar for dense financial tables or long paragraphs.

Typography guidance:
- Mobile hero title: approximately 42–52px.
- Desktop hero title: approximately 64–96px.
- Section headings: approximately 24–38px.
- Product titles: approximately 15–20px.
- Important prices: approximately 18–28px.
- Body text: approximately 14–17px.
- Use comfortable Persian line heights.
- Avoid artificial letter spacing in Persian.
- Display Persian digits in customer-facing text.
- Use appropriate thousands separators.
- Preserve readable direction for mixed Persian and Latin identifiers.
- Prevent awkward line breaks between amounts and their units.
All primary interfaces must use RTL layout and Persian language.
9. Responsive design requirements
Use a mobile-first approach.

Design and validate:
- 360px mobile.
- 390px mobile.
- 430px mobile.
- 768px tablet.
- 1024px tablet/desktop.
- 1280px desktop.
- 1440px desktop.
Core layout requirements:
- 16px minimum mobile page margins.
- 24px base section spacing.
- 12px product-grid gap.
- 12–16px standard card radius.
- Minimum 48px touch targets.
- Comfortable mobile buttons and form controls.
- No unintended horizontal overflow.
- Respect device safe areas.
- Keep critical actions accessible when the mobile keyboard is open.
- Preserve filter choices and scrolling position when users return from a product page.
Use two product columns on typical mobile displays.

Use three or four columns on tablets according to available space.

Use four or five columns on wide desktop layouts when appropriate.

The selected editorial gallery may use staggered image positions. Commercial listing grids should maintain consistent price and information alignment.
10. Header and navigation
The owner rejected the earlier crowded category navigation in the header.

Keep the redesigned Anar header as the working reference:
- Centered brand name and jewelry-inspired logo.
- Menu button on the right.
- Search button on the left.
- Warm cream background.
- Thin copper divider.
- Minimal, balanced composition.
Do not add a dense horizontal category strip above the hero.

Create an image-assisted category drawer opening from the right.

The drawer should support:
- All products.
- Dynamic product categories.
- Subcategories.
- New gold.
- Used gold.
- New arrivals.
- Discounts.
- Campaigns.
- Gold-rate information.
- Account navigation.
Current visual-reference categories include:
- انگشتر
- گردنبند
- دستبند
- گوشواره
Treat these as examples, not a hardcoded final taxonomy.

Propose a mobile bottom navigation with:
- خانه
- محصولات
- سبد خرید
- علاقه‌مندی‌ها
- حساب من
The bottom-navigation design is a proposal requiring owner review.
11. Motion and interaction design
Create an intentional motion system.

The existing Anar easing reference is:

cubic-bezier(.22,.72,.24,1)

Recommended motion:
- Page-entry transitions of 250–350ms.
- Right-side drawer transition of approximately 320ms.
- Bottom-sheet transition of 280–350ms.
- Subtle button-press feedback.
- Product-image hover zoom of 350–550ms.
- Wishlist feedback of 180–250ms.
- Add-to-cart feedback of 250–350ms.
- Gallery crossfade and swipe interactions.
- Smooth filter-state transitions.
- Gentle image and editorial composition movement.
Motion must communicate feedback and hierarchy.

Avoid distracting animations during checkout, authentication, payment verification, and financial operations.

Respect prefers-reduced-motion.

Do not animate changing financial values in ways that obscure their final amount.
12. Customer-facing pages
Design the complete customer storefront.
Home — /
Include:
- Anar header.
- Editorial hero.
- Gold-rate widget.
- Featured categories.
- New arrivals.
- Best sellers.
- Featured products.
- Selected collections.
- Active discounts.
- Campaign banners.
- Store information.
- Business hours.
- Configurable links.
- Footer.
The desktop hero should include a large arched jewelry photograph on the right, expressive Persian copy on the left, and a small editorial image detail.

The mobile hero should use a large photograph, soft peach text area, prominent Persian headline, and refined CTA.

Keep the hero adaptable to real merchant content.
Products — /products
Include:
- Product count.
- Search.
- Sorting.
- Category filters.
- New/used gold filtering.
- Weight range.
- Price range.
- Dynamic attribute filters.
- Active filter chips.
- Clear-all action.
- Product grid.
- Pagination or load-more behavior.
- Preserved scroll position.
Use a mobile filter bottom sheet and an appropriate desktop filter layout.
Category — /categories/[slug]
Include category photography, breadcrumbs, title, subcategories, related filters, and products.
Product detail — /products/[slug]
Include:
- Multiple product images.
- Thumbnail gallery.
- Fullscreen zoom.
- Touch and swipe support.
- Product name.
- Product code.
- Category.
- New/used gold type.
- Weight.
- Purity.
- Dynamic specifications.
- Separate description.
- Prominent final price.
- Discount presentation.
- Availability.
- Wishlist.
- Comparison.
- Add-to-cart action.
- Mobile sticky purchase bar.
Do not expose purchase cost, internal profit, internal wage calculation, or other confidential financial components.

Each product represents one unique physical piece. Do not introduce standard quantity increment controls for unique jewelry items.
Search — /search
Include combined search, autocomplete, product suggestions, category suggestions, result filters, recent searches as an optional future feature, no-results states, and appropriate handling of Persian and English digits.
Comparison
Allow comparison of up to four products.

Compare images, category, gold type, weight, purity, attributes, final price, and availability.

The final routing contract is pending approval.
Wishlist
Design a fully interactive mock wishlist with add, remove, empty, unavailable, and sold states.

Persistence and guest-to-customer synchronization are pending decisions.
Gold rate — /gold-rate
Include:
- Current 18-karat gold rate per gram.
- Toman display.
- Last valid update time.
- Direction of change.
- Smooth line chart.
- Historical ranges.
- Stale and unavailable states.
Do not use a candlestick chart.

Do not display invented live market data.
Discounts — /discounts
Display active discounts and eligible products.
Campaigns — /campaigns/[slug]
Include campaign imagery, description, eligible products, optional coupon code, validity dates, and expiration states.
13. Product card design exploration
The commercial product card has not been approved yet.

Create three distinct product card proposals that share the selected Anar design identity.

Concept A — Editorial Anar
- Image-first composition.
- Minimal borders.
- Warm photographic backgrounds.
- Refined typography.
- Strong visual emphasis on jewelry.
Concept B — Contemporary Boutique
- More structured product information.
- Clear price hierarchy.
- Compact gold-type and weight information.
- Carefully integrated wishlist and comparison actions.
Concept C — Premium Commerce
- Highly readable commercial information.
- Clear availability and discount states.
- Strong mobile usability.
- Efficient product browsing.
Each concept must include:
- Product image.
- Product name.
- Weight.
- Gold type.
- Final valid price.
- Optional previous price.
- Discount status.
- Wishlist.
- Comparison.
- Availability states.
- Sold state with image blur and a visible sold label.
- Reserved state.
- Price unavailable state.
- Loading and image error states.
Show all three concepts for review before committing the entire application to a single commercial card style.

Do not permanently mix three unrelated card styles into the customer storefront.
14. Cart and checkout
Cart — /cart
Include product image, product details, weight, price, removal action, availability, totals, discount information, and checkout CTA.

Display the following Persian message prominently:

«افزودن محصول به سبد خرید به معنی رزرو آن نیست. قیمت و موجودی هنگام تکمیل سفارش مجدداً بررسی می‌شوند.»

Support:
- Empty cart.
- Sold item.
- Reserved item.
- Changed price.
- Invalid discount.
- Disabled online sales.
- Offline state.
Authentication — /auth
Design:
- Login.
- Registration.
- Six-digit OTP verification.
- Forgotten password.
- Password reset.
- Password change.
- Mobile-number verification.
Registration requires first name, last name, mobile number, password, and OTP.

The documented OTP defaults are three minutes and five attempts.

Use mock-only authentication states.

Do not create an actual authentication provider.
Checkout — /checkout
Create a clear step-based experience:
1. Customer verification.
2. Delivery method.
3. Address selection.
4. Discount evaluation.
5. Price quote.
6. Final review.
7. Confirmation.
8. Reservation.
9. Payment-provider selection.
Delivery supports:
- In-store pickup.
- Store-operated courier.
Courier delivery is limited to the approved Mashhad service area.

The initial documented delivery fee is 200,000 Toman and is configurable.

Do not assume a final geographical polygon.

Include an operator-review state until delivery-zone requirements are finalized.

A quote is a price preview and does not reserve inventory.

Reservation occurs only after successful checkout confirmation.

Reservation duration is 15 minutes.

Reservation is atomic and all-or-none across every product in the order.

Do not implement reservation authority in frontend state.

The countdown must ultimately use the server-provided expiration timestamp.
15. Payment experience
The approved payment providers are:
- Bank Saderat.
- Bank Refah.
Both providers have independent availability settings.

Create payment selection, redirect progress, return-from-gateway, verification, success, failure, unknown, expiration, and delayed-payment review screens.

Payment statuses:
- CREATED
- INITIATED
- REDIRECTED
- VERIFYING
- SUCCEEDED
- FAILED
- UNKNOWN
A successful verified payment must enter the store-approval workflow.

Do not mark jewelry as SOLD immediately after a successful payment.

For UNKNOWN or processing payments:
- Keep the order visible.
- Explain that verification is pending.
- Prevent accidental duplicate payment.
- Do not treat the transaction as failed.
- Do not release inventory from the frontend.
- Provide a link to order tracking.
Use this Persian message where appropriate:

«نتیجه پرداخت شما هنوز مشخص نشده است. لطفاً تا پایان بررسی، پرداخت را تکرار نکنید.»

Do not collect bank card details or CVV.

Do not build an imitation bank login or payment-credential page.

Do not connect to real payment gateways.
16. Customer account
Create:
- /account
- /account/addresses
- /account/orders
- Order details.
- /account/notifications
- Profile editing.
- Security settings.
- Wishlist.
- Cancellation and refund tracking.
The account dashboard should display customer identity, customer code, active orders, recent orders, unread notifications, addresses, security actions, and logout.

Address fields include recipient name, mobile number, province, city, full address, postal code, coordinates, and default-address selection.

Order details must include:
- Order number.
- Order status.
- Payment status.
- Timeline.
- Historical product snapshots.
- Historical amounts.
- Delivery method.
- Address snapshot.
- Discount.
- Delivery fee.
- Total.
- Only actions permitted by the current server state.
Never recalculate historical order values from today's gold price.
17. Administration dashboard
Create a separate responsive merchant administration interface.

Use a right-side navigation sidebar on desktop and a mobile-friendly collapsible navigation system.

Retain the Anar brand through restrained burgundy accents and Persian typography.

Prioritize information density, readability, task efficiency, and operational clarity.

Convert complex management tables into structured mobile cards.
Dashboard
Provide:
- Gross sales.
- Net sales.
- Paid amounts.
- Sold weight.
- Available inventory.
- Active orders.
- Manual refunds.
- Delivery fees.
- Current gold-rate health.
- Unknown payments.
- Pending approvals.
- Operational alerts.
Include appropriate line, bar, area, and distribution charts with filters and drill-down interactions.
Product management
Design:
- Product table.
- Search.
- Filtering.
- Sorting.
- Bulk selection.
- Product editor.
- Image management.
- Draft and approval states.
- Inventory history.
- Bulk-update preview and confirmation.
Product fields include code, slug, name, category, type, weight, purity, profit percentage, wage percentage, internal purchase cost, description, dynamic attributes, product media, status, and version.

Do not expose protected fields publicly.

Product statuses:
- DRAFT
- PENDING_APPROVAL
- AVAILABLE
- ONLINE_RESERVED
- IN_PERSON_RESERVED
- PENDING_SALE_APPROVAL
- INACTIVE
- SOLD
- RETURN_PENDING
Do not create an unrestricted status-changing dropdown.

Status transitions must be authorized and validated by the future backend state machine.
Category management
Provide tree navigation, parent selection, title, slug, sort order, activation, visual representation, and dynamic attribute configuration.

Prevent invalid parent-cycle interactions.
Inventory
Provide product availability, reservation information, immutable movement history, source and destination status, actor, reason, date, and version.
Gold-rate administration
Include:
- Current rate.
- Automatic/manual mode.
- Source A and B health.
- Last successful rate.
- Source observation time.
- System retrieval time.
- Error codes.
- Source differences.
- Rate history chart.
- Anomaly alerts.
- Manual override dialog.
- Mandatory reason.
- Expiration time.
- Confirmation.
Source A is identified as Boodje Rates.

Its proposed external indicator is GOLD18 with IRR as the target currency.

Source B has not been finalized.

Do not connect either provider.

The documented polling target is approximately 60 seconds with jitter.

The documented return-to-A stability period is approximately 30 seconds.

The configurable anomaly threshold is 700,000–800,000 Toman, initially 750,000 Toman.

Unresolved alerts repeat approximately every five minutes.

Automatic collection continues during a manual override.

Manual rate authority expires and returns to automatic selection.

Exact stale thresholds, source validation rules, and production behavior remain pending.
Orders
Design order lists, filtering, details, approval, rejection, preparation, delivery management, cancellation review, historical snapshots, payment history, and refund workflow.

Support all documented order states:
- AWAITING_PAYMENT
- PAYMENT_PROCESSING
- PAYMENT_UNKNOWN
- PAYMENT_FAILED
- PAID_PENDING_SALE_APPROVAL
- SALE_APPROVED
- PREPARING
- READY_FOR_DELIVERY
- READY_FOR_PICKUP
- DELIVERING
- COMPLETED
- CANCEL_REQUESTED
- CANCELLED
- EXPIRED
- REFUND_PENDING
- REFUNDED
- REJECTED
Do not invent an unrestricted transition matrix.
Payments and reconciliation
Provide payment-attempt lists, statuses, provider filters, amounts, inquiry states, event history, discrepancy presentation, and operational review queues.

Manual conversion of an unverified payment into a successful payment is prohibited.
Reservations
Provide product, order, expiration time, payment status, lock state, release reason, and review history.
Delivery
Provide pickup and store-courier management, recipient details, masked contact data where appropriate, address snapshots, scheduling, operator checks, and delivery status history.
Returns and refunds
Support requests, review, approval, manual processing, rejection, and completion.

Preserve historical sale information.

Returned products retain their original product identity.

Do not expose sensitive financial information to unauthorized roles.
Customer management
Include search by customer code, name, surname, and mobile.

Provide status management, order history, authorized profile information, and block/unblock actions.

Blocking prevents new purchases while preserving historical records.
Staff and permissions
Create staff management, role presentation, granular permission assignment, session controls, and activity history.

Staff users cannot manage staff permissions.
Discounts and campaigns
Support direct percentage discounts, fixed-amount discounts, product selection, coupons, optional campaign relationships, start/end dates, usage limits, activation, and archives.

Direct discounts and coupons cannot be stacked.

The best eligible discount is applied.

Discount consumption occurs only after successful payment.

Do not invent the final pricing-floor policy.
Content management
Support:
- HERO_BANNER
- CATEGORY_GRID
- PRODUCT_CAROUSEL
- NEW_ARRIVALS
- BEST_SELLERS
- FEATURED
- DISCOUNTED
- CAMPAIGN
Provide ordering, visibility, content editing, media selection, product/category selection, scheduled publication, expiration, archive, and responsive preview.
Notifications
Support in-app notification management, templates, recipients, deep links, scheduling, expiration, read/unread states, and history.

The approved notification types are:
- ORDER
- PAYMENT
- DELIVERY
- PRODUCT
- DISCOUNT
- CAMPAIGN
- SECURITY
- GOLD_RATE
- SYSTEM
Standard promotional SMS is outside V1. OTP is an exception.
Reports
Create reports for:
- Sales.
- Detailed sales.
- Inventory and weight.
- Historical profit and wage.
- Payments.
- Cancellations and returns.
- Delivery.
- Customers.
- Staff.
- Audit activity.
Provide date ranges, category, price, weight, product type, status, employee, and payment-provider filters.

Design Excel/PDF export states, including queued, processing, ready, and failed.

Use historical snapshots for financial reporting.
Store settings
Include:
- Store name.
- Logo.
- Phone.
- Address.
- Geographic coordinates.
- Asia/Tehran timezone.
- Online sales toggle.
- Saderat toggle.
- Refah toggle.
- Configurable delivery fee.
The owner explicitly approved:
- Multiple business-hour intervals per weekday.
- No date-specific exceptions.
- A configurable list of store links with title, URL, and display order.
Business-hour intervals must support non-overlapping ranges and adjacent ranges.

Online sales and payment-provider settings are independent.

Disabling online sales must preserve browsing, previous orders, payment reconciliation, and existing callback processing.
System operations
Design read-only or permission-controlled views for:
- API health.
- Database readiness.
- Background jobs.
- Outbox processing.
- Failed tasks.
- Gold provider health.
- Unknown payments.
- Reservation incidents.
- Storage.
- Backups.
- Restore verification.
- Audit history.
Do not create real infrastructure-management operations.
18. Financial and data integrity
Use these approved technical conventions:
- Internal money unit: Iranian Rial.
- Customer display unit: Toman.
- Database money: BIGINT.
- Weight: NUMERIC(12,3).
- Percentage: NUMERIC(7,4).
- Reference rate: Rial per gram of 18-karat gold.
- Final rounding: HALF_UP to Rial.
- Stored timestamps: UTC.
- Display timezone: Asia/Tehran.
Do not use ordinary floating-point arithmetic for authoritative financial calculations.

The future backend is the source of truth for:
- Prices.
- Discounts.
- Inventory.
- Reservation validity.
- Delivery eligibility.
- Order totals.
- Payment verification.
- Permission checks.
The documented product pricing formulas are:

Used gold:

Weight × Rate × (1 + ProfitPercentage / 100)

New gold:

Weight × Rate × (1 + (ProfitPercentage + WagePercentage) / 100)

These formulas describe the business domain. Do not recreate an authoritative client-side pricing engine.

Do not expose internal price calculation components to customers.

Final JSON monetary serialization, fractional Toman presentation, tax rules, price floors, and some financial policies remain unresolved.
19. API integration architecture
Create a dedicated typed data-access layer.

Separate:
- UI components.
- Feature state.
- View models.
- API contracts.
- API adapters.
- Mock adapters.
- Formatting utilities.
- Validation.
- Error mapping.
The frontend should be able to switch from mock adapters to real API adapters without rewriting screen components.

Use the planned API structure below as future integration targets.

Public:
- /store/public-settings
- /home
- /categories
- /categories/:slug
- /products
- /products/:slug
- /products/compare
- /search/suggestions
- /gold-rate/current
- /gold-rate/history
- /discounts/active
- /campaigns/:slug
Customer:
- /customers/me
- /customers/me/addresses
- /customers/me/orders
- /customers/me/notifications
Commerce:
- /cart
- /cart/items
- /cart/items/:id
- /checkout/quote
- /checkout/confirm
- /orders/:id/payment-attempts
- /orders/:id/cancel-request
Administration:
- /admin/products
- /admin/orders
- /admin/gold-rate/status
- /admin/gold-rate/manual
- /admin/gold-rate/sources
- /admin/discounts
- /admin/campaigns
- /admin/staff
- /admin/reports/*
- /admin/settings
- /admin/audit
- /admin/content/*
These are planned contracts.

Do not implement production endpoints yourself.

Do not invent finalized DTO fields or authentication behavior.

Use typed mock view models and document unresolved integration assumptions.

The application must handle these documented domain errors:
- PRODUCT_UNAVAILABLE
- RESERVATION_CONFLICT
- RESERVATION_EXPIRED
- PRICE_CHANGED
- ONLINE_SALES_DISABLED
- PAYMENT_PENDING
- PAYMENT_FAILED
- DISCOUNT_INVALID
- DELIVERY_OUT_OF_ZONE
- IDEMPOTENCY_KEY_REUSED
Future sensitive operations must support server-defined idempotency.
20. Authentication and permissions
Use role-aware frontend navigation.

Roles:
- Guest.
- Customer.
- Staff.
- Manager.
- System.
The currently seeded application permission codes are:
- products.read
- products.create
- products.update
- products.publish
- products.change_status
- products.bulk_update
- orders.read
- orders.update
- orders.approve_sale
- orders.cancel
- payments.read
- payments.reconcile
- refunds.manage
- gold_rate.read
- gold_rate.manage
- discounts.manage
- customers.read
- customers.update
- staff.manage
- reports.read
- reports.export
- content.manage
- settings.manage
- audit.read
- files.manage
Prepare frontend permission checks and restricted navigation.

Do not treat UI permission checks as authoritative security.

The real backend will enforce authorization.

Do not store raw authentication tokens in local storage.

Prepare for secure server-managed sessions, CSRF protection, session revocation, expired sessions, and unauthorized access handling.
21. PWA and offline behavior
Design an installable mobile-first experience.

Prepare:
- Web app manifest integration.
- Application icons.
- Standalone layout.
- Install prompts.
- Offline fallback.
- Update-available notifications.
- Connectivity state.
- Safe-area support.
- Cache management boundaries.
- Reconnection and synchronization states.
Do not cache sensitive financial or private information by default.

Do not treat cached prices or inventory as authoritative.

Disable new financial operations while offline.

Never queue or automatically replay a payment, checkout confirmation, refund, or sensitive administrative action without an approved backend policy.

On reconnection, refetch authoritative information.

WebSocket messages should act as hints to refresh data rather than authoritative financial confirmation.
22. Mock data and prototype behavior
Use realistic, clearly distinguishable fictional mock data for visual development.

All demonstration data must be explicitly identified as MOCK DATA.

Never use real customer details, real bank information, credentials, personal addresses, or secret values.

Do not create fictional market prices that appear to be live or verified.

For gold-rate displays, use clearly labeled non-authoritative placeholders until approved data is available.

Create independent mock adapters for:
- Products.
- Categories.
- Search.
- Wishlist.
- Cart.
- Authentication.
- Checkout.
- Orders.
- Payments.
- Delivery.
- Discounts.
- Notifications.
- Reports.
- Store settings.
- Administration.
Create a development-only scenario selector for reviewing:
- Available product.
- Sold product.
- Reserved product.
- Discounted product.
- Missing price.
- Empty cart.
- Changed price.
- Reservation conflict.
- Active reservation.
- Expired reservation.
- Successful mock payment.
- Failed mock payment.
- Unknown payment.
- Stale rate.
- Provider error.
- Online sales disabled.
- Unauthorized staff.
- Offline mode.
- Loading.
- Empty results.
- Validation errors.
- Network failures.
The scenario selector must be removable from production builds.
23. Accessibility and quality
All pages must support:
- Loading.
- Empty.
- Error.
- Offline.
- Success.
- Validation.
- Disabled.
- Permission denied.
- Session expired.
- Conflict.
- Stale data.
- Processing.
- Retry.
Use:
- Semantic structure.
- Keyboard navigation.
- Visible focus indicators.
- Focus management in dialogs.
- Accessible labels.
- Alt text.
- Sufficient contrast.
- Reduced motion.
- Responsive image sizing.
- Lazy loading where appropriate.
- Stable image aspect ratios.
- No unexpected layout shifts.
- Accessible chart summaries.
Target WCAG 2.2 AA as a proposed quality objective.

Validate all primary screens at 360px mobile width without unintended horizontal overflow.
24. Explicitly excluded from V1
Do not add:
- Shared-database SaaS multi-tenancy.
- Wallets.
- Loyalty points.
- Partial payment or deposits.
- Promotional SMS.
- Third-party courier platforms.
- Microservices.
- Mandatory Redis.
- Cryptocurrency trading.
- Unapproved financial services.
- Unapproved product or payment policies.
25. Open decisions
Never silently finalize the following:
- Final store name and logo.
- Final approval of the redesigned header.
- Final commercial product card.
- Dark mode.
- Wishlist persistence.
- Best-seller ranking.
- Recommendation algorithms.
- Automatic product-code format.
- Final purity representation.
- Sensitive inventory approval rules.
- Product status transition matrix.
- Profit and wage limits.
- Minimum price policy.
- Fractional Toman display.
- BIGINT JSON serialization.
- Legal invoice and tax policy.
- Session lifetime.
- Mobile-number normalization.
- Password policy.
- Initial manager bootstrap.
- Source B.
- Final gold-rate provider validation.
- Stale-rate cutoff.
- Exact Mashhad delivery polygon.
- Payment-provider contracts.
- Delayed-payment handling.
- Concurrent discount capacity enforcement.
- Final refund and retention policies.
Use documented placeholders and configurable interface states until these decisions are approved.
26. Execution sequence
Build the frontend in controlled design milestones.
Milestone 1 — Visual foundation
- Design tokens.
- Persian typography.
- Anar color palette.
- Responsive application shell.
- Redesigned header.
- Category drawer.
- Mobile navigation proposal.
- Homepage.
- Motion system.
Milestone 2 — Product experience
- Three product card proposals.
- Product listing.
- Search.
- Filters.
- Category pages.
- Product details.
- Gallery and zoom.
- Comparison.
- Wishlist.
Milestone 3 — Purchase experience
- Cart.
- Authentication.
- OTP.
- Checkout.
- Delivery.
- Discounts.
- Reservation.
- Payment selection.
- Payment results.
- Financial edge states.
Milestone 4 — Customer account
- Dashboard.
- Profile.
- Addresses.
- Orders.
- Order details.
- Notifications.
- Security.
- Cancellation and refund tracking.
Milestone 5 — Administration
- Dashboard.
- Navigation.
- Product management.
- Inventory.
- Gold-rate administration.
- Orders.
- Payments.
- Delivery.
- Reservations.
- Returns.
- Customer management.
- Staff and permissions.
Milestone 6 — Remaining operational features
- Discounts.
- Campaigns.
- Content.
- Reports.
- Notifications.
- Files.
- Store settings.
- Audit.
- Security.
- System health.
- Backup presentation.
Milestone 7 — Final quality review
- Responsive testing.
- Accessibility.
- Performance.
- Motion refinement.
- Offline states.
- Error handling.
- API integration readiness.
- Mock isolation.
- Design consistency.
These milestones define frontend design priorities. They do not remove approved V1 functionality or replace the existing backend development roadmap.
27. First requested output
Begin with Milestone 1 and the three product card explorations from Milestone 2.

Create a polished, interactive, professional Persian RTL storefront prototype based on the selected Anar visual references.

The first review must include:
1. Mobile homepage.
2. Desktop homepage.
3. Tablet homepage.
4. Redesigned header.
5. Interactive category drawer.
6. Search overlay.
7. Mobile bottom-navigation proposal.
8. Design-system preview.
9. Three distinct product card concepts.
10. Example loading, sold, unavailable, and discount states.
11. Purposeful motion and reduced-motion behavior.
Keep the approved visual identity consistent.

Do not connect external services or create backend infrastructure.

Present the design for owner review before extending all remaining screens with an unapproved commercial product card.

The final objective is an original, polished, premium Persian jewelry shopping experience with a maintainable frontend architecture, accurate business-state representation, and a clear integration path to the existing Gold Shop PWA backend.

End of Lovable Master Prompt.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5b9364b1-7752-48b3-b9af-c7aeec29ca13).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

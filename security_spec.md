# Security Specification & Invariants — UP Seven Imóveis RJ

## Data Invariants
1. **Default-Deny Catch-All**: Unmatched paths are denied for all read and write operations.
2. **PII Isolation**: `leads`, `users`, and `auditLogs` are never readable by unauthenticated or non-admin users. Visitors may only `create` a `leads` document when `lgpdConsent == true`, `status == 'Novo'`, and `createdAt == request.time`.
3. **Draft & Unpublished Isolation**: Public reads on `properties` are restricted to `resource.data.status == 'published'`. Public reads on `developments`, `regions`, `articles`, `marketReports`, `videos`, `instagramPosts`, `testimonials`, and `faqs` are restricted to `resource.data.published == true`.
4. **Admin Verification**: `isAdmin()` requires `request.auth != null && request.auth.token.email_verified == true` and verified admin identity (`jessicaq2204@gmail.com`, `admin@x.com`, or `admins/{uid}`).
5. **Strict Key & Size Bounds**: Every write validates document ID regex `^[a-zA-Z0-9_\\-]+$`, exact keys via `hasAll` + `hasOnly`, strict types, string `.size()` limits, and bounded arrays.

## Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated read of `/leads/{leadId}`.
2. Unauthenticated list of `/leads`.
3. Creating a lead with `lgpdConsent: false`.
4. Creating a lead with forged status `status: 'Convertido'`.
5. Creating a lead with a shadow field `isAdmin: true`.
6. Unauthenticated read of a draft property (`status: 'draft'`).
7. Unauthenticated list query on `/properties` without filtering to `status == 'published'`.
8. Writing a property without admin privileges.
9. Creating a user profile with an injected `role: 'admin'` field.
10. Injecting a 10KB junk document ID (`isValidId` guard).
11. Spoofing admin email when `email_verified == false`.
12. Modifying `auditLogs` or `admins` from a non-admin session.

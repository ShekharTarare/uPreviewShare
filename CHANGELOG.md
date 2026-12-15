# Changelog

All notable changes to uPreviewShare will be documented in this file.

## [3.0.1] - 2026-12-15

### Fixed

- Preview of a page whose template exists in Umbraco but whose `.cshtml` view file is missing (deleted or not deployed) now falls back to the built-in property renderer and logs a warning. Previously it returned a blank page showing only the preview bar

### Changed

- CI: workflows use the Node 24 versions of their actions (`checkout@v7`, `setup-dotnet@v6`, `upload-artifact@v7`, `action-gh-release@v3`); Node 20 actions are deprecated on GitHub runners

## [3.0.0] - 2026-12-14

### Changed

- Upgraded to Umbraco 19 (version range `[19.0.0,20.0.0)`) and .NET 11 (`net11.0`)
- Backoffice requests now authenticate with Umbraco 19's backoffice cookie (`credentials: 'include'`) instead of reading a bearer token from the auth context, which Umbraco 19 removed
- Branding logo upload uses the shared authenticated request helper
- `ExpiredLinkCleanupService` implements the Umbraco 19 `IRecurringBackgroundJob` members: `RunJobAsync(CancellationToken)`, `IgnoredDelay`, `IgnoredDelayChanged` and `ServerRoles`. They use Umbraco's defaults, so the job's schedule and server roles are unchanged from 2.x
- Workspace view version label updated to v3.0.0
- Backoffice files are loaded with a `?v=3.0.0` query, so browsers pick up the new files after upgrading instead of running cached 2.x code

### Security

- Preview and PIN responses now send `X-Robots-Tag: noindex, nofollow`, `Cache-Control: no-store, private` and `Referrer-Policy: strict-origin-when-cross-origin`. Previously, pages rendered through the site's template had none of these, so a leaked link could be indexed or cached, and the full link (including the token) could reach third parties in the Referer header if the site used a looser referrer policy. Other sites now only ever receive the site's origin
- The package build pins `Microsoft.Bcl.Cryptography` 11.0.1 (GHSA-jhxf-6qff-p2jg). Umbraco 19.0.0 pulls in the vulnerable 10.0.2 transitively. The pin is not passed on to sites that install uPreviewShare; see the README for how to patch your site

### Test site

- Updated to Umbraco 19.0.0 and .NET 11
- Removed the deprecated `Microsoft.AspNetCore.Mvc.Razor.RuntimeCompilation` package and `AddRazorRuntimeCompilation()`; views now compile at build time
- Disabled static web asset compression to work around a .NET 11 SDK build failure with `Umbraco.Cms.StaticAssets` 19.0.0

### Notes

- The `main` branch now targets Umbraco 19
- For Umbraco 18, use the `v18/dev` branch (version 2.x); for Umbraco 17, use `v17/dev` (version 1.x)
- No database migrations in this release. Upgrading from 2.x keeps existing links, PINs, audit logs and branding
- No changes to the public preview URLs, management API routes or configuration settings

## [2.2.1] - 2026-12-14

### Fixed

- Backoffice files are loaded with a `?v=2.2.1` query on the manifest element and every relative import, so browsers load the new files after an update instead of running cached ones

### Security

- Preview and PIN responses now send `X-Robots-Tag: noindex, nofollow`, `Cache-Control: no-store, private` and `Referrer-Policy: strict-origin-when-cross-origin`. Previously, pages rendered through the site's template had none of these, so a leaked link could be indexed or cached, and the full link (including the token) could reach third parties in the Referer header if the site used a looser referrer policy. Other sites now only ever receive the site's origin

### Changed

- CI now runs on this maintenance branch and fails if the version numbers in the csproj, `umbraco-package.json`, the dashboard label and the `?v=` queries disagree
- Test site updated to Umbraco 18.4.0 and pins the patched `Microsoft.Bcl.Cryptography` 10.0.16 (GHSA-jhxf-6qff-p2jg)
- README, CONTRIBUTING and SECURITY now cover all supported versions (3.x for Umbraco 19, 2.x for Umbraco 18, 1.x for Umbraco 17)
## [2.2.0] - 2026-07-06

### Added

- Per-page branding overrides — configure distinct colors and logo per content node
- Override toggle UI with inheritance indicator ("Using global branding defaults")
- Confirmation dialog when removing per-page overrides
- Branding API now accepts optional `?nodeKey=<guid>` query parameter for per-page operations

### Changed

- ExpiredLinkCleanupService migrated to Umbraco's `IRecurringBackgroundJob` (fixes scope conflicts)
- AddCultureColumn migration uses `Create.Column().OnTable()` pattern (Umbraco-recommended)
- Workspace view tab positioned after Content, before Info (weight 150)
- Global branding cache invalidation now flushes all per-node fallback entries

### Fixed

- Ambient scope conflicts in background cleanup service on SQLite
- Error notification on unsaved content nodes (404 handled gracefully)

## [2.1.0] - 2026-07-04

### Added

- Culture/variant support — share specific language versions of multilingual content
- Language picker in Create Link dialog for variant document types
- Variant badge shown on link cards in the workspace
- New DB migration: `Culture` column added to `uPreviewShare_Links` table

## [2.0.0] - 2026-06-29

### Changed

- Upgraded to Umbraco 18 (version range `[18.0.0,19.0.0)`)
- Updated test site dependencies (Umbraco 18.0.0, RuntimeCompilation 10.0.7)
- Bumped package version to 2.0.0

### Notes

- The `main` branch now targets Umbraco 18
- For Umbraco 17, use the `v17/dev` branch (version 1.x)
- No breaking API changes; existing links continue to work as before

## [1.0.2] - 2026-06-15

### Fixed

- Minor bug fixes and stability improvements

## [1.0.0] - 2026-05-22

### Added

- Secure token link generation with 128-bit cryptographic randomness
- Time-limited expiration (1h, 6h, 24h, 7d, 30d, or no expiration)
- Max views limit (1-10,000) with atomic view counting
- PIN protection with 6-digit numeric PIN (BCrypt hashed)
- Rate limiting: 5 failed PIN attempts triggers 15-minute lockout per IP
- Encrypted session cookies (30-minute duration) after successful PIN entry
- Individual and bulk link revocation
- Audit logging with IP address, user-agent, and millisecond timestamps
- Configurable branding (primary color, background color, text color, logo)
- Auto-contrast text color calculation for accessibility
- Auto-revocation on content publish or delete via notification handlers
- Draft/Published badge on preview page based on content state
- Dedicated Workspace Tab with stats cards, link management, audit log, and branding
- Card-based UI with search, filter, and pagination
- Umbraco-native toast notifications for all operations
- Background service for expired link cleanup
- NuGet package with buildTransitive targets for App_Plugins deployment
- Full Management API with Swagger documentation
- Inline HTML rendering (no Razor view dependencies)

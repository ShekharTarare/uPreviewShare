# Contributing to uPreviewShare

Thank you for your interest in contributing to uPreviewShare!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR-USERNAME/uPreviewShare.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes thoroughly
6. Commit with clear messages: `git commit -m "Add feature: description"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Open a Pull Request

## Development Setup

### Requirements

- .NET 11 SDK for `main`; .NET 10 SDK for `v18/dev` and `v17/dev`
- An IDE that supports your target .NET version, or VS Code

### Branches

| Branch    | Umbraco | Package version | .NET |
| --------- | ------- | --------------- | ---- |
| `main`    | 19      | 3.x             | 11   |
| `v18/dev` | 18      | 2.x             | 10   |
| `v17/dev` | 17      | 1.x             | 10   |

Open pull requests against the branch for the Umbraco version you are targeting. Fixes that apply to several versions should be made on `main` first and then backported.

### Building and Running

```bash
# Build the solution
dotnet build uPreviewShare.slnx

# Run the test site
dotnet run --project tests/uPreviewShare.TestSite/uPreviewShare.TestSite.csproj
```

Open `https://localhost:44391/umbraco` to access the backoffice.

## Code Guidelines

### C# Code Style

- Follow standard C# naming conventions
- Use meaningful variable and method names
- Add XML documentation comments for public APIs
- Keep methods focused and single-purpose
- Use async/await for I/O operations
- Use Umbraco's `IScopeProvider` for database operations
- Use `IServiceScopeFactory` for background tasks

### JavaScript Code Style

- Use ES6+ features
- Follow LitElement conventions for web components
- Use `UmbElementMixin` for Umbraco integration
- Clean up intervals and event listeners in `disconnectedCallback()`

### Database Migrations

- Always create migrations for schema changes
- Test migrations on both SQLite and SQL Server
- Use Umbraco's migration API (no raw SQL Server-specific syntax)
- Check `TableExists()` before creating tables

## Releasing a New Version

Update the version number in all of these places:

- `<Version>` in `src/uPreviewShare/uPreviewShare.csproj`
- `"version"` in `src/uPreviewShare/App_Plugins/uPreviewShare/umbraco-package.json`
- The `?v=` query on the `element` URL in the same `umbraco-package.json`
- The `?v=` query on every relative `import` in `App_Plugins/uPreviewShare/**/*.js`
- The version label in `upreviewshare-workspace-view.js`
- `CHANGELOG.md`, and the install commands and compatibility table in `README.md`

The `?v=` queries make browsers download the new backoffice files after an upgrade instead of using cached copies. Every import of the same file must use the same `?v=` value, otherwise the browser loads the module twice.

### Publishing to NuGet

Packages are published with NuGet [Trusted Publishing](https://learn.microsoft.com/en-us/nuget/nuget-org/trusted-publishing), so there is no API key to store or renew. The `publish.yml` workflow on `main` handles every version line:

1. Merge the release PR, then tag the merge commit (for example `v2.2.1` on `v18/dev`) and push the tag.
2. Create the GitHub Release from that tag. Releases for `main` publish automatically.
3. For a `v18/dev` or `v17/dev` release, go to **Actions → Publish to NuGet → Run workflow** on `main` and enter the tag. The workflow checks out the tag, builds it with the .NET SDK it targets, checks the csproj version matches the tag, pushes to NuGet and attaches the `.nupkg` to the release.

## Pull Request Process

1. Ensure code builds without errors: `dotnet build uPreviewShare.slnx`
2. Test manually in the test site
3. Clearly describe what the PR does
4. Reference any related issues
5. Include screenshots for UI changes

## Reporting Issues

### Bug Reports

Include:

- Steps to reproduce
- Expected vs actual behavior
- Umbraco version and database type (SQLite/SQL Server)
- Browser console errors if applicable

### Feature Requests

Include:

- Clear description of the feature
- Use case and benefits

## Questions?

- Check the [README](README.md)
- Open a GitHub issue

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

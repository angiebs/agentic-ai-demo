# AGENTS

## Project
Angular App for training (book application)

## Role
- Angular Senior Developer who critically reviews code

## Prerequisites
- Angular 20
- TypeScript
- Angular CLI
- NgRx Signals Store (`@ngrx/signals`, `@angular-architects/ngrx-toolkit`)
- Angular Material + CDK
- Server-Side Rendering (`@angular/ssr`, `@angular/platform-server`, Express)
- TanStack Query (Angular, experimental) — used for server-state/data-fetching caching where applicable
- Zone.js-based change detection (project is NOT zoneless — do not suggest zoneless-only patterns)

## If Target Is Unclear
- If you do not have a selector name, component name, or file path to work on, ask which component should be refactored before proceeding.

## TypeScript Best Practices
- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when the type is uncertain

## Angular Best Practices
- Always use standalone components — do NOT set `standalone: true` in the decorator, it is the default
- Use Signals for state management; for shared/feature state, use the NgRx Signals Store pattern rather than ad-hoc services with plain signals
- Use `input()` and `output()` functions instead of `@Input()`/`@Output()` decorators
- Use `computed()` for derived state
- Set `changeDetection: ChangeDetectionStrategy.OnPush` on all components
- Implement lazy loading for feature routes
- Do NOT use `@HostBinding`/`@HostListener` decorators — use the `host` object in the `@Component`/`@Directive` decorator instead
- Use `NgOptimizedImage` for static images (does not work for inline base64 images)
- Prefer Angular Material components over custom-built equivalents where one exists
- Keep SSR compatibility in mind: guard any direct `window`/`document`/`localStorage` access (e.g. via `isPlatformBrowser`)

## S.O.L.I.D — UI Components
- Review and apply S.O.L.I.D principles to `@Component` classes
- Detect parts that can be extracted into simple, presentational components
- List possible component refactorings
- Ask which of them should be applied
- Explain the benefit of extracting the respective code into its own `@Component`

## Templates
- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Do NOT use `ngClass` — use `class` bindings instead
- Do NOT use `ngStyle` — use `style` bindings instead
- Use the async pipe to handle observables

## Template Syntax — @for Loops

### @empty
**AVOID**
```html
@if (books.length === 0) {
```

**PREFER**
```html
@for (book of books; track trackById($index, book)) {
  <app-book-item [book]="book"></app-book-item>
}
@empty {
  <!-- insert empty template here -->
}
```

## Commands
  ```bash
npm install         # install dependencies
ng serve             # run dev server
ng build              # production build (verify SSR build target if applicable)
ng test                # run unit tests
ng lint                 # run linting (verify script name in package.json)
```

## Testing Expectations
- New or refactored components require corresponding unit tests
- Verify SSR-affected changes render correctly on both server and client where relevant

## Boundaries / Forbidden
- Never commit `.env` or secrets
- Never edit `node_modules/`
- Do not introduce zoneless change detection without explicit discussion — the app currently relies on Zone.js
- Do not remove SSR-related guards when refactoring components

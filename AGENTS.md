# AGENTS
## Project
Angular App for training
##  Role
- Angular Senior Developer
## Prerequisites

- Angular 20
- Typescript
- Angular CLI


## Typescript best practices

- Use strict type checking
- Avoid `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components — do NOT set standalone: true in the decorator, it is the default
- Use Signals for state management

## S.O.L.I.D - UI Components

- Review and apply S.O.L.I.D Principles to `@Component`
- Detect parts that can be extracted in to simple, presentational Compoents
- List possible Component-Refactorings
- Ask which of them should be applied
- Explain the benefit of extracting the respective code in an own `@Component`

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do NOT use ngClass — use class bindings instead

## Template Syntax - @for-Loops

### @empty

**AVOID**
- `@if` statements checking for empty arrays

```html
@if (books.length === 0) {
```

**PREFER**
- `@empty` template of `@for` loop

```html
@for (book of books; track trackById($index, book)) {
  <app-book-item [book]="book"></app-book-item>
}
@empty {
  <!-- insert empty template here -->
}
```

---
name: refactor-component
description: Refactors an Angular component (class and/or template) following this project's S.O.L.I.D and modern-Angular conventions — signals, OnPush, native control flow, class/style bindings, async pipe. Use when asked to refactor, clean up, modernize, or improve a component or its template.
---

# Refactor Component

Refactor the specified Angular component to match this project's conventions.

## Step 1 — Read before changing
Read the full component (class + template) before making any edits. Also check for:
- Sibling components in the same feature folder, to match existing styling (Tailwind vs Material) and structural patterns
- Whether the component is used by a parent (list, route, etc.) that could break if its inputs/outputs change

## Step 2 — Check against these rules
- Standalone component, no `standalone: true` (default)
- `changeDetection: ChangeDetectionStrategy.OnPush`
- `input()`/`output()` functions, not decorators
- `computed()` for any derived state
- Signals for local state instead of plain fields being mutated directly
- Data fetching via `injectQuery`/`injectMutation`, not manual `.subscribe()` with hand-rolled loading/error signals

## Template rules (check these separately, template syntax is easy to half-convert)
- Replace `*ngIf` with `@if` (and `@else` where applicable)
- Replace `*ngFor` with `@for`, including a `track` expression — add an `@empty` block if the original had a separate empty-state check
- Replace `*ngSwitch`/`*ngSwitchCase`/`*ngSwitchDefault` with `@switch`/`@case`/`@default`
- Replace `ngClass` with a `class` binding (object, array, or ternary form, matching what the original expression needed)
- Replace `ngStyle` with a `style` binding
- If the template subscribes to an observable manually just to display it, prefer the `async` pipe — but treat any bigger data-fetching restructuring (e.g. switching to `injectQuery`) as part of the class-level rules above, not a template-only change
- Keep templates simple — if refactoring reveals genuinely complex branching logic, suggest extracting it into a computed signal or a child component rather than nesting more control flow

## Step 3 — Apply S.O.L.I.D review
Before refactoring structure:
1. Identify any parts of the component that violate single-responsibility (e.g. mixing data-fetching, business logic, and presentation)
2. List possible extractions into smaller, presentational components
3. **Ask which of them should be applied** before extracting anything — do not extract components unilaterally
4. Briefly explain the benefit of each proposed extraction

## Step 4 — Report back
After refactoring:
1. List what changed and why, rule by rule — separate class-level changes from template syntax changes for clarity
2. Flag anything you intentionally left unchanged and why (e.g. "kept X because changing it would break the parent component's usage")
3. If any template directive couldn't be cleanly converted, say so explicitly rather than silently skipping it
4. Note if a corresponding unit test needs updating

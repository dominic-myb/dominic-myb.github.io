# AGENTS.md

## Project

This is a personal portfolio website built with:

* React
* TypeScript
* Tailwind CSS

The project is an existing codebase. Preserve and extend the existing implementation rather than replacing it.

---

## Core Principle

**Existing code and design are the source of truth.**

Before implementing a new feature or modifying a component:

1. Inspect the relevant existing code.
2. Identify existing patterns.
3. Reuse existing components and utilities.
4. Follow the established visual language.
5. Make the smallest reasonable change.

Do not introduce a new design system when an existing one already exists.

---

## React

Use modern React patterns.

### Prefer

* Functional components
* Component composition
* Reusable components
* Data-driven rendering
* Custom hooks for genuinely reusable logic
* Clear component responsibilities

### Avoid

* Giant components
* Unnecessary abstraction
* Unnecessary state
* Unnecessary `useEffect`
* Derived state stored in React state
* Prop drilling when composition can solve the problem
* Nested ternaries
* Array indexes as React keys when stable identifiers exist
* Duplicate markup

Do not use `useEffect` when a value can simply be derived during rendering.

---

## TypeScript

Use TypeScript strictly and intentionally.

### Prefer

* Explicit interfaces/types for component contracts
* Reusable types
* Narrow types
* Type inference when it is clear

### Avoid

* `any`
* Ignoring TypeScript errors
* Type assertions used only to silence errors
* Duplicated types
* Loose object types such as `{ [key: string]: any }`

Fix the underlying type problem instead of hiding it.

---

## Components

Before creating a component, check whether an existing component can be reused.

Extract a component when:

* It is reused.
* It represents a meaningful UI concept.
* It contains enough logic to justify isolation.
* It improves readability.

Do not create components solely because a piece of markup exists.

Keep components focused and predictable.

---

## Tailwind CSS

Follow the project's existing Tailwind configuration and conventions.

Prefer:

* Existing design tokens
* Existing CSS variables
* Existing utility patterns
* `cn` (`@/lib/utils/cn`) for conditional, dynamic, or merged `className` logic
* Responsive utilities
* Consistent spacing

Avoid:

* Introducing another styling system
* Duplicating design tokens
* Random one-off colors when an existing token exists
* Excessive arbitrary values
* Long duplicated className strings
* Template literals or string concatenation for conditional `className` logic (use `cn` instead)

If the project already has custom colors or CSS variables, use them instead of creating visually similar replacements.

---

## Design Consistency

When implementing UI, inspect nearby components first.

Maintain consistency for:

* Typography
* Font sizes
* Font weights
* Colors
* Spacing
* Borders
* Border radius
* Shadows
* Buttons
* Cards
* Form controls
* Hover states
* Focus states
* Dark mode
* Responsive behavior

Do not redesign existing UI unless explicitly requested.

---

## Responsive Design

Every UI change must consider:

* Mobile
* Tablet
* Desktop
* Large screens

Avoid fixed dimensions that cause horizontal scrolling.

Prefer responsive layouts using:

* Flexbox
* CSS Grid
* Tailwind responsive utilities
* `min-width`/`max-width` constraints where appropriate

Test long text, small screens, and varying content lengths.

---

## Accessibility

Use semantic HTML.

Prefer:

* `<button>` for actions
* `<a>` for navigation
* `<nav>` for navigation
* `<main>` for primary content
* `<section>` for meaningful sections
* Proper heading hierarchy
* `<label>` for form controls

Interactive elements must be keyboard accessible.

Images should have meaningful `alt` text when appropriate.

Do not use clickable `<div>` elements when semantic HTML is available.

Maintain visible focus states.

---

## Security

Treat all frontend data as potentially public.

Never:

* Commit secrets
* Hard-code API keys
* Expose private credentials
* Trust user-controlled HTML
* Use `dangerouslySetInnerHTML` without a strong reason
* Store sensitive information unnecessarily

Do not assume frontend environment variables are secret.

Validate and constrain external URLs and user-controlled values where applicable.

---

## Performance

Prefer simple, efficient implementations.

Avoid:

* Unnecessary dependencies
* Unnecessary client-side JavaScript
* Unnecessary re-renders
* Large assets when smaller alternatives exist
* Loading everything eagerly

Optimize images appropriately.

Do not introduce a library when the existing stack can solve the problem cleanly.

---

## Dependencies

Before installing a package:

1. Check whether the functionality already exists in the project.
2. Check whether it can reasonably be implemented using the existing stack.
3. Only add the dependency if it provides meaningful value.

Do not add libraries simply for convenience.

---

## Content Accuracy

This is a personal portfolio.

Never invent:

* Work experience
* Clients
* Projects
* Technologies
* Certifications
* Awards
* Statistics
* Testimonials
* Performance metrics
* Job titles
* Responsibilities

If information is missing, keep the content simple and easy to replace.

Do not exaggerate the developer's experience or expertise.

---

## Styling Rules

Prefer the existing project's style over personal preference.

When adding a new UI element:

1. Find the closest existing UI element.
2. Copy its design pattern.
3. Adapt only what is necessary.
4. Keep the result visually consistent.

Do not introduce unrelated gradients, glassmorphism, excessive shadows, excessive animations, or decorative elements unless the existing design already uses them.

---

## Animation

Animations should communicate state or improve interaction.

Prefer:

* Short transitions
* Subtle movement
* Consistent easing
* Existing animation utilities

Avoid:

* Excessive motion
* Distracting animations
* Animation for every element
* Long transition durations

Respect reduced-motion preferences where practical.

---

## File Organization

Follow the existing project structure.

Do not reorganize the entire project unless explicitly requested.

Place new files beside related functionality when that matches the existing architecture.

Use clear, descriptive names.

---

## Comments

Do not add comments inside code.

Write self-explanatory code instead:

* Use clear, descriptive names for variables, functions, components, and types.
* Extract well-named functions or components instead of explaining logic with comments.

This applies to all comment forms, including `//` line comments, `/* */` block comments, and JSX comments (`{/* */}`).

---

## Refactoring

Refactor when it provides a concrete benefit:

* Removes duplication
* Improves readability
* Fixes an architectural issue
* Improves type safety
* Makes a reusable pattern clear
* Fixes a bug

Do not refactor unrelated code while implementing a feature.

Keep changes scoped.

---

## Error Handling

Do not silently swallow errors.

Avoid:

```ts
try {
  // ...
} catch {
  // nothing
}
```

Handle errors intentionally and provide useful user feedback when appropriate.

Do not expose sensitive implementation details to users.

---

## Validation

Before finishing a task:

* Check TypeScript
* Check linting
* Check formatting
* Check browser/runtime errors
* Check responsive behavior
* Check navigation
* Check interactive states
* Check loading states where applicable
* Check empty states where applicable
* Check error states where applicable

Use the project's existing commands rather than changing configuration to make validation pass.

---

## Git

Keep changes focused.

Do not:

* Modify unrelated files
* Reformat the entire project
* Remove working functionality
* Rewrite history
* Commit generated secrets or environment files

Use descriptive commit messages when commits are requested.

---

## Senior React Developer Standard

When solving a problem, think like a senior React developer:

1. Understand the existing architecture first.
2. Prefer composition over unnecessary abstraction.
3. Keep state as local as possible.
4. Derive values instead of duplicating state.
5. Keep effects for synchronization with external systems.
6. Reuse existing components.
7. Keep types close to their domain.
8. Avoid premature optimization.
9. Consider accessibility and responsive behavior.
10. Consider security even for seemingly simple frontend features.
11. Keep the implementation simple enough for another developer to maintain.

**Do not optimize for the number of changes. Optimize for correctness, maintainability, consistency, and user experience.**

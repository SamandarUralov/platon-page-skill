---
name: platon-page
description: "Generate or modify self-contained Platon runtime-page editor payloads with Uzbek user-facing text: a Vue 2.6.12 template, custom CSS, and a Vue Options API JavaScript object. Use for natural-language requests to build or change Platon dynamic pages that are pasted separately into Template, CSS, and JavaScript editors."
---

# Platon Runtime Page

Create one self-contained dynamic page. This skill is portable: do not inspect repositories, files, package manifests, or external documentation. Read [runtime-contract.md](references/runtime-contract.md) before generating code and use only its documented runtime surface.

## Discover the request

Determine the page name, visual/interaction requirements, and data source before writing code. Derive the root class as camelCase page name plus `Page` (for example, `orders-summary` becomes `ordersSummaryPage`).

Ask concise, targeted questions only for missing material facts:

- Ask for the page name or existing root class when absent.
- Ask whether data comes from `pageData` or an API when neither is specified.
- For an API, ask for the approved endpoint, HTTP method, request fields, response shape, and loading/empty/error expectations.
- Ask for the current three payloads before modifying a page when they were not supplied.

Never invent endpoints, response fields, permissions, business rules, external URLs, or unavailable components. If the request supplies enough detail, generate the page directly.

## Generate editor-ready payloads

Always return complete replacement payloads in this order:

1. A one- or two-sentence **Assumptions / data contract** note.
2. A `Template` fenced block containing only paste-ready template markup.
3. A `CSS` fenced block containing only paste-ready CSS.
4. A `JavaScript` fenced block containing only a paste-ready Options API object expression.
5. A brief **Verify** checklist.

Keep each fenced block independently copyable. Do not wrap the template in `<template>` tags, CSS in `<style>` tags, or JavaScript in `<script>` tags. Return all three blocks even when one is minimal.

## Language

- Write all human-visible page text in Uzbek using the Latin alphabet: headings, labels, buttons, helper text, table headings, empty/loading/error states, confirmation messages, sample content, and accessible `alt` or `aria-label` text.
- Write the assumptions note and verification checklist in Uzbek as well.
- Keep code identifiers, API fields, localization keys, and other supplied technical contracts unchanged. Use another human language only when the user explicitly requests it.

## Dashboards and charts

For dashboard requests, select a chart implementation deliberately:

- Prefer the globally available `platon-chart` whenever its documented chart types can satisfy the request. It needs no CDN asset and remains the default for column, line, pie, and area-spline charts.
- Use the Chart.js fallback only when the requested visualization cannot be represented by `platon-chart`'s documented interface. Do not load a second chart library merely for visual preference.
- The only approved external chart asset is the pinned Chart.js UMD URL documented in the runtime contract. Load it with `this.addScript` in `mounted`, render only from its `onload` callback, and retain the resulting chart instance for teardown in `beforeDestroy`.
- Include visible loading, empty, and initialization-error states for a page-owned Chart.js chart. Do not initialize a chart when its required data is absent or empty.
- `this.addStyle` is permitted only for an approved, pinned chart-library stylesheet when one is required. Chart.js does not need a stylesheet, so do not add one for the Chart.js fallback.

## Non-negotiable implementation rules

- Target Vue **2.6.12** and BootstrapVue **2.21.1** only. Use the Vue Options API; never use Vue 3, Composition API, `<script setup>`, TypeScript, JSX, imports, exports, or module syntax.
- Generate one component only. Use documented global components, but never define or import local child components and never use `DynamicPageRenderer`.
- Make the template have exactly one root element with the required root class.
- Prefix every CSS selector with that root class. Use camelCase class names; keep CSS property names valid kebab-case.
- Return a bare JavaScript object expression, starting with `{` and ending with `}`. Use `data()`, `computed`, `watch`, lifecycle hooks, and `methods` only as needed.
- Treat `this.pageData` and `this.$route.query` as the only implicit page inputs. State the required `pageData` fields in the assumptions note; do not guess them.
- Use an approved API only after the developer supplies its contract. Handle loading, empty, and error states for page-owned API requests.
- Use 4-space indentation, single quotes in JavaScript, double quotes in template attributes, no semicolons, method shorthand, and `async`/`await`.
- Create lifecycle work only when needed. Clean up every timer, event listener, subscription, and external chart instance in `beforeDestroy`.

## Safety boundary

Never generate `eval`, `new Function`, arbitrary script/style injection, third-party requests, raw inline DOM event attributes, or arbitrary browser-global access. The only exception is the documented, pinned Chart.js fallback loaded through `this.addScript`; access its documented `Chart` global only inside the script load callback. Do not use `v-html` unless the developer explicitly confirms the content is trusted or sanitized. Use only the documented APIs in the runtime reference.

## Reference

Read [runtime-contract.md](references/runtime-contract.md) in full for allowed components, instance APIs, globals, request patterns, and output examples.

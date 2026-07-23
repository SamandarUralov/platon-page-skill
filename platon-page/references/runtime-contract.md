# Runtime contract

This is the complete portable contract for `platon-page`. Do not inspect a project or use a package/documentation source to expand it.

## Platform

- Vue 2.6.12 with the Options API.
- BootstrapVue 2.21.1 is globally installed.
- The page renderer evaluates the JavaScript editor value as a JavaScript expression, then uses it as Vue component options.
- The template, CSS, and JavaScript editors are separate. Do not emit wrapper tags or module syntax.
- The page receives `pageData`; its page query is available as `this.$route.query`.

## Component rules

Use normal kebab-case markup for the following globally registered Platon components:

`platon-grid`, `platon-table-page`, `platon-form`, `platon-btn`, `p-modal`, `platon-menu`, `platon-table`, `multi-table`, `multi-tab`, `p-table`, `platon-form-element`, `key-value`, `platon-layout`, `platon-topbar`, `platon-left-menu`, `platon-chart`, `platon-map-chart`, `map-polygon`, `map-widget`, `map-viewer`, `image-gallery`, `map-marker-picker`, `platon-input-data-list`, `p-input-data-list`, `p-notification-container`, `tiny-mce`, `date-range-picker`, `platon-link`, `upload-control`, `icon-picker-dialog`, `tree-select`, `p-datepicker`, and `v-style`.

Do not use `dynamic-page-renderer`. Do not declare a `components` option.

Use BootstrapVue components only when their standard Vue 2 BootstrapVue syntax is known. Prefer this conservative portable set: `b-alert`, `b-badge`, `b-button`, `b-card`, `b-card-body`, `b-card-header`, `b-col`, `b-container`, `b-form`, `b-form-group`, `b-form-input`, `b-form-select`, `b-form-textarea`, `b-img`, `b-link`, `b-list-group`, `b-list-group-item`, `b-row`, `b-spinner`, `b-table`, `b-tabs`, and `b-tab`.

Do not guess props, events, slots, or methods for Platon-specific components. If their required interface is not supplied in the request, choose plain HTML or a documented BootstrapVue component instead.

## Approved Vue and BootstrapVue instance APIs

- Vue: `this.$nextTick`, `this.$refs`, `this.$emit`, `this.$route`, `this.$router`, `this.$set`, and `this.$delete`.
- BootstrapVue: `this.$bvToast.toast(message, options)` and `this.$bvModal` only when the request provides the desired behavior. Use toast options such as `{ title: 'Saved', variant: 'success', solid: true }`.
- Route inputs: read `this.$route.query.someKey`; navigate only with `this.$router.push(...)` when the target is supplied.

## Approved Platon instance APIs

| API | Use |
| --- | --- |
| `this.pageData` | Server-supplied page data. Do not assume its shape. |
| `this.$api` | Approved API client. Use `.get`, `.post`, `.put`, `.patch`, or `.delete` only for a supplied endpoint contract. |
| `this.$http` | Raw HTTP client; prefer `$api` for approved application APIs. |
| `this.$apiUrl(endpoint)` | Build an application API URL when an approved endpoint needs a URL. |
| `this.$media(path)` | Build a media-store URL. |
| `this.$user` | Current user object; only access fields explicitly supplied by the request. |
| `this.$const` | Project constants; only use a named constant supplied by the request. |
| `this.$l(key, fallback)` | Localize text. Use when the request provides translation keys or asks for localization. |
| `this.$ll(key, params, fallback)` | Localize parameterized text when its key and parameter contract are supplied. |
| `this.$m` | Moment.js instance API, for a requested date/time operation. |
| `this.$platonFile(id)` | Create a file URL from a supplied file ID. |
| `this.$platonAuthFile(id)` | Create an authenticated file URL from a supplied file ID. |
| `this.$downloadFile(id)` | Download a supplied file ID. |
| `this.$userRefresh()` | Refresh current-user state only when requested. |

Avoid every other `$...` API unless the user supplies its exact contract.

## Approved external chart fallback

`platon-chart` is the default chart component. Use it first for its documented chart types and options. When a requested dashboard visualization cannot be represented by that component, the page may use Chart.js as the sole external fallback.

The approved Chart.js asset is the pinned UMD build:

```js
'https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js'
```

Use the runtime asset helpers only for this narrow purpose:

```js
this.addScript('https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js', {
    async: true,
    onload: () => {
        // Chart is available here.
    }
})
```

- `this.addScript(url, { async, onload })` appends a script and invokes `onload` after it loads. It reuses a URL already added by the runtime and invokes that callback immediately.
- `this.addStyle(url)` appends a stylesheet. It is allowed only when an approved chart library requires a pinned stylesheet. Chart.js requires no stylesheet; do not emit `addStyle` for Chart.js.
- Do not inject arbitrary assets, request another CDN library, or use unpinned URLs. Do not use `window`, `document`, or arbitrary browser globals.
- The Chart.js UMD build exposes `Chart`. Access that global only in the `onload` callback for the approved script, then pass it to a page method if needed.

For a Chart.js chart, the template must contain a `<canvas ref="...">`, state must include `isChartLoading`, `chartError`, and the chart instance, and rendering must wait for `onload`. Before creating or replacing a chart, verify that the required data exists and is non-empty. Destroy the previous instance before reuse and call `.destroy()` in `beforeDestroy`. The runtime helper has no error callback, so `chartError` can report validation or Chart.js initialization failures; preserve the loading state until the load callback runs.

### Dashboard example

Assume `pageData.salesByMonth` is a non-empty array of `{ month, revenue, orders }` objects. Built-in column and pie charts handle the standard metrics; the external fallback is reserved here for a radar chart of a selected month.

```vue
<section class="salesDashboardPage">
    <b-alert v-if="!hasSalesData" show variant="secondary">No sales data is available.</b-alert>
    <platon-chart v-else :options="salesChartOptions"></platon-chart>
    <platon-chart v-if="hasSalesData" :options="ordersChartOptions"></platon-chart>

    <section class="radarPanel" aria-label="Selected month performance">
        <b-alert v-if="isRadarLoading" show variant="info">Loading chart…</b-alert>
        <b-alert v-else-if="radarError" show variant="danger">{{ radarError }}</b-alert>
        <b-alert v-else-if="!hasRadarData" show variant="secondary">No selected-month data is available.</b-alert>
        <canvas v-else ref="radarChart"></canvas>
    </section>
</section>
```

```js
{
    data() {
        return {
            isRadarLoading: true,
            radarError: '',
            radarChartInstance: null
        }
    },
    computed: {
        salesRows() {
            return Array.isArray(this.pageData.salesByMonth) ? this.pageData.salesByMonth : []
        },
        hasSalesData() {
            return this.salesRows.length > 0
        },
        selectedMonth() {
            return this.salesRows[0] || null
        },
        hasRadarData() {
            return this.selectedMonth && typeof this.selectedMonth.revenue === 'number' && typeof this.selectedMonth.orders === 'number'
        },
        salesChartOptions() {
            return {
                type: 'column',
                title: 'Monthly sales',
                data: this.salesRows,
                xLabel: 'month',
                xPoints: {
                    revenue: 'Revenue',
                    orders: 'Orders'
                }
            }
        },
        ordersChartOptions() {
            return {
                type: 'pie',
                title: 'Orders by month',
                data: this.salesRows,
                xPoints: {
                    month: 'orders'
                }
            }
        }
    },
    mounted() {
        if (!this.hasRadarData) {
            this.isRadarLoading = false
            return
        }

        this.addScript('https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js', {
            async: true,
            onload: () => {
                this.isRadarLoading = false
                this.$nextTick(() => this.renderRadarChart(Chart))
            }
        })
    },
    beforeDestroy() {
        if (this.radarChartInstance) this.radarChartInstance.destroy()
    },
    methods: {
        renderRadarChart(ChartConstructor) {
            if (!this.hasRadarData || !this.$refs.radarChart) return

            try {
                if (this.radarChartInstance) this.radarChartInstance.destroy()

                this.radarChartInstance = new ChartConstructor(this.$refs.radarChart, {
                    type: 'radar',
                    data: {
                        labels: ['Revenue', 'Orders'],
                        datasets: [{
                            label: this.selectedMonth.month,
                            data: [this.selectedMonth.revenue, this.selectedMonth.orders]
                        }]
                    }
                })
            } catch (error) {
                this.radarError = 'Unable to render the selected-month chart.'
            }
        }
    }
}
```

## Approved global helpers

Use these only when they directly solve the request: `moment`, `platonFileUrl(id)`, `platonImageUrl(id)`, `downloadPlatonFile(id)`, `genpass()`, `plus(...numbers)`, `minus(...numbers)`, `multiply(...numbers)`, and `divide(...numbers)`.

Do not rely on jQuery, `window`, `document`, `localStorage`, `sessionStorage`, direct `fetch`, or unlisted globals. The `Chart` identifier is the only allowed exception, and only inside the `onload` callback for the approved Chart.js UMD asset.

## Data and API pattern

Use `pageData` directly for supplied initial data. For a supplied API contract, keep the state explicit and predictable:

```js
{
    data() {
        return {
            isLoading: false,
            errorMessage: '',
            items: []
        }
    },
    async mounted() {
        await this.loadItems()
    },
    methods: {
        async loadItems() {
            this.isLoading = true
            this.errorMessage = ''

            try {
                const response = await this.$api.get('/approved-endpoint')
                this.items = response.data.items || []
            } catch (error) {
                this.errorMessage = 'Unable to load items.'
            } finally {
                this.isLoading = false
            }
        }
    }
}
```

Replace the endpoint and response shape only with values supplied by the developer. Do not claim that the example endpoint or `items` field exists.

## Template and CSS rules

- Use exactly one root node, such as `<section class="ordersSummaryPage">`.
- Prefix every selector: `.ordersSummaryPage {}`, `.ordersSummaryPage .summaryCard {}`, `.ordersSummaryPage .isEmpty {}`.
- Use camelCase class names, including the root class. CSS property names remain kebab-case: `background-color`, not `backgroundColor`.
- Prefer component-local classes. Do not target `html`, `body`, `*`, external component internals, or another page's classes.
- Keep content accessible: semantic elements, actual `<button type="button">` for actions, explicit labels for inputs, useful `alt` text, and visible loading/error/empty states when applicable.
- Render untrusted values with `{{ value }}`. Use `v-html` only after explicit confirmation that HTML is trusted or sanitized.

## Forbidden output

Do not generate `import`, `export`, `require`, `module.exports`, `<script>`, `<style>`, `<template>`, Vue 3 APIs, TypeScript, JSX, `eval`, `new Function`, arbitrary dynamically appended scripts/styles, direct external requests, undocumented APIs, custom local components, or `DynamicPageRenderer`. The only asset exception is the approved pinned Chart.js fallback loaded with `this.addScript`; use `this.addStyle` only for a documented pinned stylesheet required by an approved chart library.

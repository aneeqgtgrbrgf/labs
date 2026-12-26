
# Lab 09 - Rendering Performance Report

## Objective
To compare SSR, SSG and CSR rendering methods in Next.js.

## Implementation
Three separate pages were created:

1. SSR - Server-Side Rendering
2. SSG - Static Site Generation
3. CSR - Client-Side Rendering

## Testing Method
Google Chrome DevTools Network tab was used to observe:
- Page loading time
- Time to First Byte (TTFB)
- Network requests
- Browser rendering behavior

## Performance Findings

### SSR
SSR generates HTML on the server for each request.
It provides fresh content but requires server processing.

### SSG
SSG generates HTML during the build process.
It provides pre-generated pages and is suitable for fast delivery
of content that does not need to change on every request.

### CSR
CSR renders and updates content in the browser using JavaScript.
It is useful for interactive applications but depends on
client-side JavaScript execution.

## Measured Results

| Method | Loading Time | TTFB |
|--------|--------------|------|
| SSR    | [Enter result] | [Enter result] |
| SSG    | [Enter result] | [Enter result] |
| CSR    | [Enter result] | [Enter result] |

## Best Use Cases

- SSR: Dynamic pages and frequently changing data.
- SSG: Blogs, documentation and static content.
- CSR: Interactive dashboards and browser-based applications.

## Conclusion
SSR, SSG and CSR provide different rendering approaches.
The appropriate method depends on content freshness,
interactivity and performance requirements.

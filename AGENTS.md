# Shop

A small shop: a React page and a Node API that prices a cart. One package, no database.

- `server/quote.ts`: every price rule. Pure functions; the API and the page only show what it says.
- `server/app.ts`: HTTP. Errors a person can fix are a `QuoteError` and answer 400 with their message.
- `web/`: React 19, plain CSS with the variables in `web/style.css`. No component library.
- `e2e/`: Playwright, against the built app.

## Rules
- Money is whole cents (`number`). Only `web/money.ts` turns it into text.
- A price rule gets a test in `server/quote.test.ts`; something people see gets one in `web/*.test.tsx` or `e2e/`.
- Every input has a label. Text in the interface is plain English.
- Node runs the TypeScript files as they are: import with the `.ts` ending, no enums or parameter properties.

## Checks
`npm run typecheck`, `npm run lint`, `npm test`, `npm run build`. CI also runs `npm run e2e`.

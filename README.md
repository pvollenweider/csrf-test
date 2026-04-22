
# Safari CSRF Repro (Minimal Test)

Minimal test to reproduce potential Safari / WebKit issues with synchronous XHR POST requests used for CSRF token bootstrap.

## Requirements

- Node.js 18+
- npm

## Install

```bash
npm install
```

## Run

```bash
npm start
```

Then open:

- http://localhost:8080

## What it does

1. Loads `/csrf.js`
2. Script performs a **synchronous POST** to `/token`
3. Logs whether request is emitted and received

## Query Parameters

Use on homepage:

- `?mode=sync` (default)
- `?mode=async`
- `?cookie=1` set test cookie
- `?header=1` add custom CSRFTOKEN header (default on)
- `?delay=5000` delay token response in ms

Examples:

- http://localhost:8080/?mode=sync
- http://localhost:8080/?mode=async
- http://localhost:8080/?mode=sync&cookie=1
- http://localhost:8080/?mode=sync&header=0

## Ask tester to provide

- Browser version
- HAR export
- Console logs
- Whether POST /token appears in network tab

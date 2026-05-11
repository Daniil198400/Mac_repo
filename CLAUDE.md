# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Playwright end-to-end test suite for the LuckyStake gaming platform. TypeScript, Chromium only, sequential execution (1 worker).

## Commands

```bash
# Install dependencies
npm ci

# Install Playwright browsers
npx playwright install --with-deps

# Run all tests
npx playwright test

# Run a single test file
npx playwright test tests/login.luckystake.spec.ts

# Run tests with visible browser
npx playwright test tests/Prod.Games/GC/Providers --headed

# Run tests filtered by tag
npx playwright test tests/Prod.Games/GC/Providers --grep "@providers" --headed

# Run Dev environment provider tests
npx playwright test tests/Dev.Games/GC/Providers --headed

# Open the HTML test report
npx playwright show-report ./playwright-report

# Record a new test
npx playwright codegen --browser chromium
npx playwright codegen --device="iPhone 11"
```

## Architecture

### Test Organization (`tests/`)
- `Prod.Games/` — production environment game provider tests
- `Dev.Games/` — development environment game provider tests
- `SmokeRegress/` — smoke and regression suites
- `SWEEPNEXT/` — sweep/next feature tests
- `Winpot/` — Winpot-specific tests
- `mobile.tests/` — mobile viewport tests
- `BO.spec.ts`, `BO2.spec.ts` — back-office panel tests

### Page Objects (`pages/`)
POM pattern: `LoginPage`, `HomePage`, `PaymentForm`, `ProfilePage`, `UserFormPage` etc. Each page class wraps locators and actions for a specific UI section.

### Utilities (`utils/`)
Shared helpers used across test specs (auth, data generation, etc.).

### Key Config
- `playwright.config.ts` — single worker, Chromium only, headless, screenshots always on, 90-second timeout per action, HTML + list reporters
- `tsconfig.playwright.json` / `tsconfig.jest.json` — separate TS configs for Playwright vs Jest contexts

### e2e/ and k6_tests/
- `e2e/` — additional Playwright suite (separate from `tests/`)
- `k6_tests/` — k6 performance/load test scripts (not run via npm test)

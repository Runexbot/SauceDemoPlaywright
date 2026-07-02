Sauce Demo QA Automation Suite (Playwright)

## Overview

This repository contains the End-to-End (E2E) automated test suite for SauceDemo

## Prerequisites

- Node.js (v20 or higher)
- npm or yarn

## Setup Instructions

1. Clone the repository: `git clone https://github.com/Runexbot/SauceDemoPlaywright.git`
2. Move directory `cd .\SauceDemoPlaywright\`
3. Install dependencies: `npm install`
4. Install Playwright browsers: `npx playwright install`

## Execution Instructions

- Run all tests: `npx playwright test`
- Run tests in UI mode: `npx playwright test --ui`
- View HTML Report: `npx playwright show-report`

## Architecture Highlights

- `pages/`: Contains all Page Object Models (LoginPage, InventoryPage, CheckoutPage)
- `tests/`: Contains the E2E test specifications
- Implements strict assertions and handles calculations dynamically

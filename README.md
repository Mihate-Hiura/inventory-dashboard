# Intelligent Inventory Dashboard

This project is a Next.js (App Router) frontend application for **Scenario B: The Intelligent Inventory Dashboard** of the Keyloop Technical Assessment. It provides dealership managers with a real-time overview of their vehicle stock, automatically identifies aging stock, and allows logging of actionable insights.

## Features
- **Inventory Visualization**: Filterable list of all vehicles in stock (by Make, Model, Age).
- **Aging Stock Identification**: Visually highlights vehicles in inventory for >90 days.
- **Actionable Insights**: Managers can log and persist actions (e.g., "Price Reduction Planned") on aging stock.

## Tech Stack
- **Framework**: Next.js 15 (App Router), React 19
- **UI**: Radix UI Themes, CSS, Lucide React
- **Language**: TypeScript
- **Backend Mock**: `json-server`
- **Testing**: 
  - Unit Tests: Jest & React Testing Library
  - E2E/BDD: Cucumber & Playwright

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation
1. Clone the repository and navigate to the project folder:
   ```bash
   cd inventory-dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers (for E2E tests):
   ```bash
   npx playwright install
   ```

### Running the Application
The application requires both the Next.js frontend and the JSON Server mock backend to be running simultaneously.

1. Start the application:
   ```bash
   npm run dev
   ```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the dashboard.

### Running Tests

**Unit Tests (Service Layer & Core Logic)**
```bash
npm run test
```

**End-to-End BDD Tests (Cucumber & Playwright)**
Make sure your development server (`npm run dev`) are running, then execute:
```bash
npm run e2e
```

---

## AI Collaboration Narrative

### Strategy for Guiding the AI
My approach to collaborating with the AI (Google Antigravity) was strictly managerial. Rather than asking the AI to simply "build the app," I directed it with firm architectural boundaries. I enforced the use of a decoupled **Abstract Service Layer** to prevent UI components from making raw HTTP calls.

### Verifying and Refining Output
To ensure the output met production standards, I engaged in a rigorous verify-and-refine cycle:
- **Test-Driven Refinement:** I wrote Gherkin `.feature` files describing the business requirements (like filtering and logging actions) and had the AI generate the step definitions. When we encountered issues with Playwright interacting with Radix UI React Portals, I guided the AI to inspect the DOM and refine the locators globally.
- **Code Organization:** As the AI built out the data fetching logic, I actively instructed it to refactor raw Axios calls into a base `HttpService` class, promoting code reuse across the `VehicleService` and `ActionService`.

### Ensuring Final Quality
Final quality was ensured by validating that the AI's generated code could pass both our rigorous Jest unit test suite (covering the service logic) and our Cucumber E2E tests (covering the user journeys). By explicitly bounding the AI's tasks and verifying its outputs against predefined test scenarios, I was able to rapidly build a robust, maintainable, and highly polished application.

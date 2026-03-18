# Wave2 E2E Automation Tests

End-to-end automation testing suite for the Wave2 AI Strategy Agent application using Playwright.

## 📋 Overview

This project contains comprehensive E2E tests for the Wave2 application, covering:
- AI Strategy creation and configuration
- Multi-step workflow verification (Objectives & KPIs, Technology Readiness, Data Readiness, AI Readiness, Responsible AI, Use Cases)
- Use case promotion and execution
- Session persistence testing

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ng-navaneetha/Wave2_e2e_Automation.git
   cd wave2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

### ▶️ Running Tests

**Run all tests**
```bash
npm test
```

**Run specific test file**
```bash
npx playwright test tests/e2eFullFlow.spec.js
```

**Run tests in headed mode** (see browser)
```bash
npx playwright test --headed
```

**Run tests in debug mode**
```bash
npx playwright test --debug
```

**Run with specific project** (browser)
```bash
npx playwright test --project=chromium
```

### 📊 Viewing Test Reports

After test runs, view the HTML report:
```bash
npx playwright show-report
```

This opens an interactive report showing:
- Test results and status
- Screenshots on failure
- Video recordings (on failure)
- Execution traces
- Console logs

## 📁 Project Structure

```
wave2/
├── tests/
│   ├── e2eFullFlow.spec.js          # Main E2E test suite
│   ├── globalSetup.js               # Global setup (login)
│   └── pages/
│       ├── fixtures.js              # Custom fixtures with auth
│       └── LoginPage.js             # Login page object
├── testData/
│   └── testData.js                  # Test data and configuration
├── storageState.json                # Saved session (auto-generated)
├── playwright.config.js             # Playwright configuration
├── package.json                     # Dependencies
├── .env                             # Environment variables
└── README.md                        # This file
```

## 🔑 Key Features

### Authentication
- Automatic login via `globalSetup.js`
- Session persistence across tests
- Storage state saved to `storageState.json`
- Automatic re-authentication if session expires

### Fixtures
- Custom `authenticatedPage` fixture
- Automatic login checks
- Session validation

### Test Coverage

**Main Test: "AI Strategy Agent - End-to-End Flow"**
- ✅ Strategy creation and naming
- ✅ Objectives & KPIs configuration
- ✅ Technology Readiness assessment
- ✅ Data Readiness evaluation
- ✅ AI Readiness review
- ✅ Responsible AI compliance
- ✅ Use case recommendations and promotion
- ✅ Execution plan generation
- ✅ Navigation to Execution Agent

**Persistence Test: "AI Strategy Agent - Verify session persistence"**
- ✅ Session persistence across page reloads
- ✅ Recommendation content verification
- ✅ Readiness score cards validation

## 🛠️ Debugging Tips

1. **Use debug mode to step through tests:**
   ```bash
   npx playwright test --debug
   ```

2. **Check test reports for failures:**
   ```bash
   npx playwright show-report
   ```

3. **View console logs in report:**
   - Open HTML report
   - Click on failed test
   - Check "Console" tab

4. **Enable trace on failure:**
   - Traces are auto-collected on failure
   - View traces in the report or with: `npx playwright show-trace trace.zip`

## 📝 Writing New Tests

1. Create test file in `tests/` directory
2. Use the `authenticatedPage` fixture for automatic authentication:
   ```javascript
   import { test, expect } from "./pages/fixtures.js";
   
   test("My new test", async ({ authenticatedPage: page }) => {
     // Your test code
   });
   ```

3. Import test data:
   ```javascript
   import testData from "./testData.js";
   ```

4. Run specific test:
   ```bash
   npx playwright test tests/myTest.spec.js
   ```

## 🔄 CI/CD Integration

Tests are configured to run in CI environments (GitHub Actions):
- Single worker mode
- 2 retries on failure
- HTML reports generated
- Videos and traces on failure



## 👤 Author

- **Repository**: [Wave2_e2e_Automation](https://github.com/ng-navaneetha/Wave2_e2e_Automation)
- **Owner**: ng-navaneetha

## 📄 License

MIT License - See LICENSE file for details

---

**Questions or Issues?** Open an issue on the GitHub repository.

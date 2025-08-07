# Caseware Cloud Engagement Properties Fetcher

A Node.js command-line application that fetches and displays engagement properties from the Caseware Cloud API in a formatted summary.

## Features

- 🔍 Fetch engagement properties using engagement ID and bearer token
- 📊 Display comprehensive engagement information in organized sections:
  - Basic Information (ID, Name, Product, Version, etc.)
  - Status & Workflow (Current status, lockdown status)
  - Company Information (Entity details, business numbers, location)
  - Financial Information (Currency, periods, dates)
  - Firm Information (Firm details and addresses)
  - Technical Details (SE version, templates, configuration)
  - Workflow Stages (Complete workflow with current position)
- ⚡ Easy-to-use command-line interface
- 🛡️ Comprehensive error handling and validation

## Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Run the application with your engagement ID and bearer token:

```bash
node index.js <engagementId> <bearerToken>
```

### Example

```bash
node index.js H7ifV-xtThqUxyl8wetA4g ZTAxMmFiOTEtMGU4ZC1iNmRlLWQ0YWQtMjJkMTVlMmIzYzk5Ojg4OTc1ZTIxLWI5NDAtNjY0My1kNTFhLTBlMWRkYTg1MGJjNDo1M2I1NWE4Yy1kYjUzLTQzZjktODgzOC0zOWMwYWUzZmI0M2Q=
```

### Using npm script

You can also use the npm start script:

```bash
npm start H7ifV-xtThqUxyl8wetA4g ZTAxMmFi...
```

## Sample Output

```
🔍 Fetching engagement properties...

📊 ENGAGEMENT PROPERTIES SUMMARY
══════════════════════════════════════════════════

📋 BASIC INFORMATION
─────────────────────────
• ID: H7ifV-xtThqUxyl8wetA4g
• Name: Acme Corporation Ltd.
• Product: US Review
• Number: Review
• File Name: New Test
• Version: 6.51
• Created: 8/7/2025, 12:56:01 AM

🔄 STATUS & WORKFLOW
─────────────────────────
• Current Status: Created
• Status Description: Initial stage: Created
• Lockdown Status: Unlocked

🏢 COMPANY INFORMATION
─────────────────────────
• Entity Name: Acme Corporation Ltd.
• Entity Number: 438200
• Business Number: 55555555
• Organization Type: corporation
• Country: Canada (CA)
• Status: active

💰 FINANCIAL INFORMATION
─────────────────────────
• Currency: USD (US Dollar) - Symbol: $
• Current Period: 0
• Period: 1/1/2016 - 12/31/2016

✅ Summary complete!
```

## API Details

- **Base URL**: `https://us.cwcloudtest.com/byron10/e/eng/{engagementId}`
- **Endpoint**: `/api/v1.10.0/engagement/getEngagementProperties`
- **Method**: POST
- **Authentication**: Bearer token in Authorization header
- **Content-Type**: application/json

## Error Handling

The application includes comprehensive error handling for:
- Missing or invalid command-line arguments
- HTTP request failures
- API authentication issues
- Malformed API responses
- Network connectivity problems

## Requirements

- Node.js 12+ 
- `node-fetch` package (automatically installed)

## Development

The main application logic is contained in the `EngagementPropertiesFetcher` class, which handles:
- API communication
- Data formatting and display
- Error handling

To extend functionality, you can:
1. Add new display sections by modifying the `displayEngagementSummary` method
2. Add data filtering or processing in the `fetchEngagementProperties` method
3. Extend error handling for specific use cases

## License

ISC

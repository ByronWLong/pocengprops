<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Caseware Cloud Engagement Properties Fetcher

This is a Node.js application that fetches engagement properties from the Caseware Cloud API and displays them in a formatted summary.

## Project Context

- **Purpose**: Command-line tool to retrieve and display engagement properties from Caseware Cloud
- **API**: Uses Caseware Cloud Engagement API v1.10.0
- **Authentication**: Bearer token authentication
- **Output**: Formatted console output with engagement details

## Key Components

- **EngagementPropertiesFetcher**: Main class that handles API communication and data formatting
- **Command-line interface**: Takes engagement ID and bearer token as arguments
- **Error handling**: Comprehensive error handling for API failures and invalid inputs
- **Data formatting**: Structures engagement data into readable sections

## API Details

- **Endpoint**: `/api/v1.10.0/engagement/getEngagementProperties`
- **Method**: POST
- **Authentication**: Bearer token in Authorization header
- **Response**: JSON with engagement objects array

## Code Standards

- Use clear, descriptive variable names
- Include JSDoc comments for methods
- Handle errors gracefully with user-friendly messages
- Use console formatting (emojis, separators) for better readability
- Follow Node.js best practices for command-line applications

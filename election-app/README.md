# Election Education App 🇮🇳

Empowering Indian citizens with simple, accurate, and accessible electoral information.

## Features
- **AI-Powered Election Guide**: Real-time, context-aware chatbot powered by Google Gemini to answer voting queries.
- **Voter Eligibility Checker**: An interactive, multi-step tool to quickly determine voting eligibility based on ECI guidelines.
- **Election Lifecycle Timeline**: A visual, step-by-step breakdown of the election process from registration to results.
- **Election Updates Hub**: A dedicated page for tracking ongoing state/national elections and viewing the upcoming electoral calendar.
- **Interactive FAQ**: Comprehensive accordion-style answers to common electoral questions.

## Tech Stack
- **Framework**: React 19 (Vite)
- **AI Intelligence**: Google Gemini 2.0 Flash SDK
- **Backend Logging Proxy**: Node.js Express (for Google Cloud Logging)
- **Styling**: Vanilla CSS with modern Glassmorphism and Responsive Design
- **Icons**: Lucide React
- **Navigation**: React Router 7

## Architecture
- **Component-Driven Frontend**: Modular React components (AIAssistant, Navbar, Footer) for high maintainability.
- **Client-Side Data Flow**: All user inputs (Eligibility Checker) are processed locally to ensure 100% data privacy.
- **AI Integration Layer**: Secure, client-side integration with the Google Generative AI API for low-latency responses.
- **Google Cloud Logging Integration**: A custom logging utility (`cloudLogger.js`) that sends structured logs to a backend proxy (`server.js`). This allows frontend events to be captured directly by **Google Cloud Logging** in production environments (like Cloud Run).
- **Routing Logic**: Organized page-based routing for a seamless Single Page Application (SPA) experience.
- **State Management**: Efficient use of React Hooks (useState, useEffect, useMemo) for real-time UI updates.

## Security
- **Encrypted Communication**: All API calls to the Gemini AI engine are performed over secure, encrypted HTTPS protocols.
- **Zero-Data Persistence**: The application does not store user inputs, chat history, or personal eligibility data in any database or cloud storage.
- **Secrets Management**: Sensitive API credentials are kept secure using environment variables (`.env`) to prevent exposure in the source code.
- **Client-Side Sanitation**: Input fields are sanitized and handled via React's state management to prevent common web vulnerabilities like XSS.

## Accessibility
- **Responsive Layout**: Mobile-first design ensures full usability across all screen sizes (phones, tablets, desktops).
- **Semantic HTML**: Proper use of `<main>`, `<section>`, and `<header>` tags for better screen reader navigation.
- **Interactive Feedback**: Aria-labels and clear focus states on all buttons and input fields.
- **Visual Clarity**: High-contrast typography and clear icons to assist users with visual impairments.

## Monitoring & Logging
The application uses **Google Cloud Logging** to monitor AI performance and application health:
- **Production Logs**: When deployed to Google Cloud Run, frontend logs are proxied through the Express server and can be viewed in the **Logs Explorer** in the Google Cloud Console.
- **Structured Data**: Logs include metadata such as severity levels, timestamps, and error stacks to facilitate rapid troubleshooting.

## Disclaimer
*This application is for **educational and informational purposes only**. It is not an official government platform. While we strive for accuracy, users are strongly encouraged to verify all information on the official [Election Commission of India (ECI)](https://eci.gov.in/) portal for legal and registration purposes.*

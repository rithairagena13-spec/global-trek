# 🌍 Global Trek

### Discover destinations. Plan adventures. Explore the world.

Global Trek is a responsive travel-planning application that helps users discover countries, organize travel itineraries, manage trip budgets, and simulate travel bookings.

The project demonstrates modern React state management using Redux Toolkit, Context API, TanStack Query, and React Router.

---

## 🎥 Project Demonstration

**Watch the Global Trek video walkthrough:**

[![Watch Global Trek Walkthrough](https://img.shields.io/badge/▶_Watch-Video_Walkthrough-C58B45?style=for-the-badge&logo=loom&logoColor=white)](https://www.loom.com/share/cfd8300104cc4f048569f825561a0c36)

[**View the complete video on Loom →**](https://www.loom.com/share/cfd8300104cc4f048569f825561a0c36)

---

## ✨ Features

- **Destination Discovery:** Browse countries and explore information fetched from the REST Countries API.
- **Search and Filtering:** Search destinations and filter by region, with filters synchronized to the URL.
- **Itinerary Management:** Add, remove, and organize destinations in a personal travel itinerary.
- **Budget Management:** Set a travel budget, record expenses, and track remaining funds.
- **Booking Simulation:** Complete a simulated checkout with asynchronous processing and error handling.
- **User Preferences:** Save theme and currency preferences using the Context API.
- **Persistent State:** Preserve itinerary, budget, and preferences across browser sessions.
- **Responsive Interface:** Use the application on desktop, tablet, and mobile screens.
- **Dark Mode:** Switch between light and dark themes.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| Vite | Development server and build tool |
| Tailwind CSS v4 | Styling and responsive layouts |
| Redux Toolkit | Global client-side state |
| React Redux | Connecting React components to Redux |
| Context API | Managing user preferences |
| TanStack Query | Server-state fetching and caching |
| React Router | Navigation and URL-based filters |
| Vitest | Unit and integration testing |
| React Testing Library | Component testing |

## 🧠 State Management Architecture

Global Trek uses different state-management solutions depending on the type and purpose of the data.

| State Type | Technology | Examples |
|---|---|---|
| Local State | React `useState` | Form inputs and temporary UI states |
| Shared State | React component props | Data shared between related components |
| Global Client State | Redux Toolkit | Itinerary, budget, and booking state |
| Server State | TanStack Query | Destination data from the REST Countries API |
| URL State | React Router | Destination search and region filters |
| Preferences State | Context API | Theme and currency preferences |

### Redux Toolkit

Redux Toolkit manages the application's global client-side state through feature-based slices:

- **Itinerary Slice:** Adds, removes, and clears destinations.
- **Budget Slice:** Updates budgets and manages expenses.
- **Booking Slice:** Handles asynchronous checkout operations.

The application uses event-based action names, prepare callbacks, memoized selectors with `createSelector`, and `createAsyncThunk` for asynchronous booking operations.

### Context API

The Preferences Context manages user preferences, including theme and currency. Preferences are stored in local storage so they remain available after refreshing the application.

### TanStack Query

TanStack Query manages destination data from the REST Countries API, including fetching, caching, loading states, and error handling.

### URL State

React Router's `useSearchParams` keeps destination search and region filters in the URL. This makes filtered destination views shareable and supports browser navigation.

## 💾 Persistence Strategy

The application uses browser local storage for selected non-sensitive client state.

| Data | Persistence |
|---|---|
| Itinerary | `localStorage` |
| Travel Budget | `localStorage` |
| User Preferences | `localStorage` |
| Booking Status | Not persisted |
| Authentication | Not implemented |

Booking status is intentionally excluded from persistence to avoid restoring temporary checkout states after a browser session.

## 🧪 Testing

Vitest and React Testing Library are used for testing the application's functionality.

Current test coverage includes:

- Adding and removing itinerary destinations.
- Preventing duplicate destinations.
- Clearing the itinerary.
- Calculating itinerary counts.
- Updating travel budgets.
- Adding and removing expenses.
- Calculating total expenses and remaining budgets.
- Handling successful, pending, and failed checkout states.

**Current test result: 14 passing tests across 3 test files.**

Run all tests:

```bash
npm run test:run
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/rithairagena13-spec/global-trek.git
```

### 2. Navigate into the project

```bash
cd global-trek
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

If your API proxy requires an API key, create a `.env.local` file in the project root and add the required variable:

```env
REST_COUNTRIES_API_KEY=your_api_key
```

Use the exact environment variable required by your API configuration. Keep private credentials out of source control.

### 5. Start the development server

```bash
npm run dev
```

### 6. Run the production build

```bash
npm run build
```

### 7. Run tests

```bash
npm run test:run
```

## 📁 Project Structure

```text
global-trek/
├── public/
├── src/
│   ├── api/
│   ├── app/
│   ├── components/
│   ├── context/
│   ├── features/
│   │   ├── booking/
│   │   ├── budget/
│   │   └── itinerary/
│   ├── hooks/
│   ├── pages/
│   ├── test/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## 🔐 Security and Deployment Notes

The REST Countries API configuration uses environment variables and a Vite development proxy where required.

The Vite development proxy is not a production security boundary. Before deployment, configure a server-side or serverless API proxy and store any private API credentials as hosting environment variables.

Never expose private API keys in browser code or commit them to GitHub.

## 🎯 Learning Objectives

This project demonstrates practical understanding of:

- Choosing the appropriate state-management solution.
- Managing complex global state with Redux Toolkit.
- Using Context API for application-wide preferences.
- Fetching and caching remote data with TanStack Query.
- Synchronizing application filters with URL parameters.
- Handling asynchronous operations and errors.
- Persisting selected client-side state.
- Writing automated tests with Vitest and React Testing Library.
- Building responsive and accessible React interfaces.

## 👩‍💻 Author

**Project Author**

Global Trek — Week 10 Global State Management Project.

---

**Global Trek — Discover destinations. Plan adventures. Explore the world.**
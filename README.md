# 📝 React Todo App (REST API, Routing & TanStack Query)

A modern, multi-page Single Page Application (SPA) for task management built with **React**, **React Router**, and **TanStack Query (React Query)**, featuring smart server-state caching, optimistic UI updates, debounced live search, multi-criteria sorting, and Light/Dark theme support.

---

## ✨ Features

- **Server State & Caching (`TanStack Query v5`):**
  - Automatic data fetching, background synchronization, and smart caching via `useQuery` (`staleTime` configuration for instant navigation between routes).
  - Declarative mutations (`useMutation`) with automatic cache invalidation (`invalidateQueries`).
  - **Optimistic UI Updates:** Instant checkbox toggling via `onMutate` cache manipulation with automatic snapshot rollback (`onError`) if a network request fails.
- **Multi-Page Navigation (`React Router v7`):**
  - `/` — Welcome home page with quick navigation.
  - `/tasks` — Main task dashboard with filtering, sorting, and bulk actions.
  - `/tasks/new` & `/tasks/:id/edit` — Dedicated routes for creating and editing tasks with URL parameter handling (`useParams`) and programmatic navigation (`useNavigate`).
  - `/about` — Project overview and tech stack details.
- **Reusable Form (`TodoForm`):** A single controlled form component handling both task creation and editing with input validation and pre-filled fields.
- **Filtering & Live Search (`FilterBar`):**
  - Filter by status: _All_, _Active_, _Completed_.
  - Case-insensitive live search powered by `lodash/debounce` (250ms delay) with timer cleanup on unmount.
- **Multi-Criteria Sorting:** Sort tasks by creation date (Newest / Oldest) or alphabetically by name (A–Z / Z–A) without mutating cached state.
- **Light & Dark Theme (`useTheme`):** Automatically detects the OS color scheme on first visit, toggles themes seamlessly across the entire layout via CSS Custom Properties, and persists user preference in `localStorage`.
- **Request Guards:** Prevents duplicate API calls by disabling inputs and action buttons using mutation pending states (`isPending` and `variables`).

---

## 🛠 Tech Stack

- **Frontend:** React (Hooks: `useState`, `useMemo`, custom hooks)
- **Data Fetching & Caching:** TanStack Query (`@tanstack/react-query`)
- **Routing:** React Router v7 (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Outlet`, `useParams`, `useNavigate`)
- **HTTP Client:** Axios (configured `axiosInstance` with `.env` support)
- **Styling:** SCSS Modules (`.module.scss`) + Native CSS Variables (`variables.css`)
- **Utilities:** `lodash/debounce`, `Intl.DateTimeFormat`
- **Build & Deployment:** Create React App (`react-scripts`), Vercel

---

## 📁 Project Structure

```text
src/
├── api/                     # Base Axios configuration (baseURL, timeout, headers)
│   └── axiosInstance.js
├── components/              # Reusable UI primitives
│   └── Button/
├── hooks/                   # Shared custom React hooks
│   └── useTheme.js
├── layouts/                 # Shared page layouts & navigation bar
│   ├── MainLayout.jsx
│   └── MainLayout.module.scss
├── pages/                   # Route-level page components
│   ├── HomePage.jsx
│   ├── TasksPage.jsx
│   ├── TaskFormPage.jsx
│   ├── AboutPage.jsx
│   └── PageCard.module.scss
├── styles/                  # Global CSS variables for Light & Dark themes
│   └── variables.css
├── todo/                    # Todo feature module
│   ├── api/                 # API service methods for /todos endpoints
│   ├── components/          # FilterBar, TodoForm, TodoItem
│   ├── utils/               # Date formatting and sorting helpers
│   ├── ToDoComponent.jsx
│   └── ToDoComponent.module.scss
├── App.js                   # QueryClientProvider & Route definitions
└── index.js                 # App entry point with BrowserRouter
```

---

## 🚀 Getting Started

### 1. Clone the repository & install dependencies

```bash
git clone https://github.com/starchenkodenys3/react-todo-rest-api.git
cd react-todo-rest-api
npm install
```

### 2. Configure environment variables

Create a `.env` file in the root directory (next to `package.json`) and specify your REST API base URL (see `.env.example`):

```env
REACT_APP_API_URL=http://localhost:3030/
```

### 3. Start your REST API backend (e.g., `json-server` or `MockAPI.io`)

Make sure your API server is running and serves `/todos` with objects matching the following schema:

```json
{
  "id": "1",
  "name": "Learn TanStack Query",
  "description": "Implement caching and optimistic UI updates",
  "completed": false,
  "creationDate": "2026-11-29T19:00:00.000Z"
}
```

### 4. Run the development server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

# Expense Tracker (MERN + GraphQL)

<h2 align="center">
  <a href="https://expense-tracker-mern-gql.onrender.com/" target="_blank">
    <img src="https://img.shields.io/badge/Live%20Site-Expense%20Tracker-green?style=for-the-badge&logo=vercel" alt="Live Site"/>
  </a>
</h2>

<p align="center">
  <a href="https://expense-tracker-mern-gql.onrender.com/" target="_blank"><b>https://expense-tracker-mern-gql.onrender.com/</b></a>
</p>

Expense Tracker is a full-stack MERN app that uses GraphQL for data access. Users can sign up, log in, and manage income/expense transactions with category statistics and a dashboard chart.

## Table of Contents

- [Expense Tracker (MERN + GraphQL)](#expense-tracker-mern--graphql)
  - [Table of Contents](#table-of-contents)
  - [Am I Responsive](#am-i-responsive)
  - [Project Goals](#project-goals)
  - [User Experience (UX)](#user-experience-ux)
    - [User Stories](#user-stories)
    - [Design](#design)
    - [Wireframes](#wireframes)
      - [Sign Up](#sign-up)
      - [Login](#login)
      - [Dashboard](#dashboard)
      - [Update Transaction](#update-transaction)
  - [User Interface](#user-interface)
    - [Sign Up Screen](#sign-up-screen)
    - [Login Screen](#login-screen)
    - [Dashboard Screen](#dashboard-screen)
    - [Update Transaction Screen](#update-transaction-screen)
  - [Features](#features)
  - [Future Features](#future-features)
  - [Data and API](#data-and-api)
  - [Technologies Used](#technologies-used)
    - [Languages](#languages)
    - [Frontend](#frontend)
    - [Backend](#backend)
    - [Tools](#tools)
  - [Testing](#testing)
    - [Manual Testing](#manual-testing)
    - [Linting](#linting)
  - [Deployment](#deployment)
    - [Local Setup](#local-setup)
    - [Run Locally](#run-locally)
    - [Render Deployment](#render-deployment)
  - [Credits](#credits)
  - [Acknowledgements](#acknowledgements)

## Am I Responsive

![Am I Responsive](assets/amiresponsive.png)

## Project Goals

- Provide a simple, secure way to track income and expenses.
- Visualize spending patterns by category.
- Offer a smooth CRUD flow for transactions.

## User Experience (UX)

### User Stories

- As a new user, I want to sign up and receive an avatar automatically.
- As a returning user, I want to log in and see my dashboard.
- As a user, I want to add, edit, and delete transactions.
- As a user, I want to view category statistics in a chart.
- As a user, I want confirmations before destructive actions.

### Design

- **Color scheme**: Tailwind utility classes with gray base surfaces and accent gradients (pink/indigo/orange) to highlight totals and headers.
- **Typography**: Default Tailwind sans-serif stack for clean readability.
- **Layout**: Card-based dashboard with a chart and transaction list for quick scanning.

### Wireframes

Wireframes were created for the UI.


#### Sign Up

![Sign Up Wireframe](assets/wireframes/signup.png)

#### Login

![Login Wireframe](assets/wireframes/login.png)

#### Dashboard

![Dashboard Wireframe](assets/wireframes/dashboard.png)

#### Update Transaction

![Update Transaction Wireframe](assets/wireframes/update-transaction.png)


## User Interface

Screenshots of the live UI based on the deployed build.

### Sign Up Screen

![Sign Up Screen](assets/screencapture-expense-tracker-mern-gql-onrender-signup-2026-05-31-18_23_14.png)

### Login Screen

![Login Screen](assets/screencapture-expense-tracker-mern-gql-onrender-login-2026-05-31-18_05_06.png)

### Dashboard Screen

![Dashboard Screen](assets/screencapture-expense-tracker-mern-gql-onrender-2026-05-31-18_05_36.png)

### Update Transaction Screen

![Update Transaction Screen](assets/screencapture-expense-tracker-mern-gql-onrender-transaction-6a1c617ad3991d5ed8d66857-2026-05-31-18_06_10.png)


## Features

- **Authentication**: Sign up, log in, and log out using session-based auth.
- **Transactions**: Create, edit, and delete income/expense records.
- **Category stats**: Aggregated chart of spending and income by category.
- **Dashboard**: Summary cards and charts for at-a-glance insights.
- **Avatars**: DiceBear avatars with a deterministic local fallback.
- **Safety**: Confirmation modals for logout, delete, and edit actions.
- **Feedback**: Toast notifications for success and error states.

## Future Features

- Date range filters and advanced search.
- Export transactions to CSV.
- Budget limits and alerts.
- Multiple currencies and localization.

## Data and API

- **GraphQL API** served by Apollo Server and Express.
- **MongoDB** stores users, transactions, and session data.
- **Authentication** uses Passport with session storage in MongoDB.

## Technologies Used

### Languages

- JavaScript
- HTML
- CSS

### Frontend

- React 19
- Vite
- Tailwind CSS
- Apollo Client
- Chart.js + react-chartjs-2
- react-router-dom
- react-hot-toast
- react-icons

### Backend

- Node.js
- Express 5
- Apollo Server 5
- GraphQL
- Mongoose
- Passport

### Tools

- npm
- Git and GitHub
- Render (deployment)

## Testing

### Manual Testing

| Feature | Test | Result |
| --- | --- | --- |
| Sign up | Create a new user with name, username, password, gender | Pass |
| Login | Log in with valid credentials | Pass |
| Create transaction | Add income and expense entries | Pass |
| Edit transaction | Update amount, date, or category | Pass |
| Delete transaction | Confirm deletion in modal | Pass |
| Logout | Confirm logout in modal | Pass |
| Chart | Category stats update after create/edit | Pass |

### Linting

- Run `npm run lint --prefix frontend` to check frontend lint rules.

## Deployment

### Local Setup

1. Install backend dependencies:
	- `npm install`
2. Install frontend dependencies:
	- `npm install --prefix frontend`
3. Create a `.env` file in the project root:
	- `MONGO_URI` = MongoDB connection string
	- `SESSION_SECRET` = session secret
4. (Optional) Create `frontend/.env` with:
	- `VITE_NODE_ENV=development` (points the client to `http://localhost:4000/graphql`)

### Run Locally

- Start the backend (root): `npm run dev`
- Start the frontend (frontend): `npm run dev`

### Render Deployment

- **Build Command**: `npm run build`
- **Start Command**: `npm start`
- Ensure the environment variables from `.env` are added to the Render service.

## Credits

- DiceBear Avatars API for user profile images.
- Chart.js and react-chartjs-2 for data visualization.

## Acknowledgements

- Thanks to the open-source community for the libraries used in this project.

# Employee Management System – Frontend

A responsive Employee Management System built using React, TypeScript, Vite, Material UI, Redux Toolkit, and TanStack Query.

## Tech Stack

- React
- TypeScript
- Vite
- Material UI (MUI)
- Redux Toolkit
- TanStack Query
- Axios
- React Router
- MUI X Data Grid
- ESLint

## Features

- Secure login using JWT authentication
- Protected routes
- Dashboard
- Employee listing and management
- Add, edit, and delete employees
- Search and filtering
- Pagination and sorting
- Form validation
- API integration with Spring Boot backend
- Centralized API configuration using environment variables

## Prerequisites

- Node.js 22+
- npm
- Git

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/AshnaGopi/employee-management-frontend.git
   ```

2. Navigate to the project:

   ```bash
   cd employee-management-frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root:

   ```env
   VITE_API_BASE_URL=http://localhost:8080
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

The frontend runs at:

`http://localhost:5173`

## Available Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start development server     |
| `npm run build` | Build production application |
| `npm run lint`  | Run ESLint                   |

## Backend Integration

Spring Boot backend repository:

https://github.com/AshnaGopi/employee-management-backend

## Environment Configuration

The API base URL is configured through `VITE_API_BASE_URL`.

Do not commit your actual `.env` file or sensitive credentials.

---

Developed as a full-stack portfolio project.

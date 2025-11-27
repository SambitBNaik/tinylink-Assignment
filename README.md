# TinyLink

TinyLink is a modern, full-stack URL shortener application built with Next.js, Prisma, and Tailwind CSS. It allows users to create short links, track clicks, and manage their URLs through a clean and responsive dashboard.

## Features

- **URL Shortening**: Instantly create short links for long URLs.
- **Custom Aliases**: Optionally define custom short codes (e.g., `tinylink/my-custom-code`).
- **Analytics**: Track the number of clicks and the last clicked timestamp for each link.
- **Dashboard**: A centralized view to manage all your created links.
- **Responsive Design**: Optimized for both desktop and mobile devices.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [SQLite](https://www.sqlite.org/) (via Prisma)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd tinylink
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Configuration:**
    Create a `.env` file in the root directory. You can copy the example if provided, or simply define your database URL.
    ```env
    # .env
    DATABASE_URL="file:./dev.db"
    ```

4.  **Set up the database:**
    This project uses SQLite. Run the following command to push the schema to the database:
    ```bash
    npx prisma db push
    ```

5.  **Run the development server:**
    ```bash
    npm run dev
    ```

6.  **Open the application:**
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## API Documentation

The application provides a RESTful API for managing links.

### 1. Get All Links
Retrieves a list of all created short links, ordered by creation date (newest first).

- **Endpoint**: `GET /api/links`
- **Response**: `200 OK`
  ```json
  [
    {
      "id": "cm3...",
      "originalUrl": "https://example.com",
      "shortCode": "abc123",
      "clicks": 5,
      "lastClickedAt": "2023-10-27T10:00:00.000Z",
      "createdAt": "2023-10-26T09:00:00.000Z"
    }
  ]
  ```

### 2. Create a Link
Creates a new short link. You can optionally provide a custom `code`.

- **Endpoint**: `POST /api/links`
- **Body**:
  ```json
  {
    "url": "https://example.com",
    "code": "optional-custom-code" // Optional. Must be 6-8 alphanumeric chars if provided.
  }
  ```
- **Response**: `201 Created`
  ```json
  {
    "id": "cm3...",
    "originalUrl": "https://example.com",
    "shortCode": "optional-custom-code",
    "clicks": 0,
    "lastClickedAt": null,
    "createdAt": "..."
  }
  ```
- **Errors**:
    - `400 Bad Request`: Invalid URL or invalid custom code format.
    - `409 Conflict`: Custom code already exists.

### 3. Get Link Details
Retrieves details for a specific short link.

- **Endpoint**: `GET /api/links/:code`
- **Response**: `200 OK`
  ```json
  {
    "id": "...",
    "originalUrl": "...",
    "shortCode": "...",
    ...
  }
  ```
- **Errors**: `404 Not Found` if the link does not exist.

### 4. Delete a Link
Deletes a short link permanently.

- **Endpoint**: `DELETE /api/links/:code`
- **Response**: `204 No Content`
- **Errors**: `404 Not Found` if the link does not exist.

## How Redirects Work

When you visit `http://localhost:3000/:code` (e.g., `http://localhost:3000/abc123`):

1.  The application looks up the `shortCode` in the database.
2.  If found:
    -   It increments the `clicks` counter.
    -   It updates the `lastClickedAt` timestamp.
    -   It redirects you to the `originalUrl` with a `307 Temporary Redirect` (or `302` depending on implementation).
3.  If not found:
    -   It shows a 404 Not Found page.

## Deployment

This application is optimized for deployment on [Vercel](https://vercel.com/).

1.  Push your code to a GitHub repository.
2.  Import the project into Vercel.
3.  Vercel will automatically detect Next.js and configure the build settings.
4.  **Important**: Since this uses SQLite, the database file is local. For a production deployment, you should switch the Prisma provider to a server-based database like PostgreSQL (e.g., Vercel Postgres, Supabase, or Neon) and update the `DATABASE_URL` environment variable in Vercel.

## Project Structure

- `app/`: Contains the application routes and pages (Next.js App Router).
    - `api/`: Backend API routes for creating and managing links.
    - `[code]/`: Dynamic route for handling URL redirects.
- `components/`: Reusable UI components (Header, Forms, Tables).
- `lib/`: Utility functions and shared configuration (e.g., Prisma client instance).
- `prisma/`: Database schema and migrations.
- `public/`: Static assets.

## License

This project is open source and available under the [MIT License](LICENSE).
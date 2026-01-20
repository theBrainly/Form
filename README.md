# Survey Form Application

A modern, secure, and responsive survey application built with Next.js 16, TypeScript, and MongoDB. This application features a public survey form and a protected admin dashboard for managing authentications.

## Features

- **Public Survey Form**: Comprehensive form collecting user details (Education, Experience, Goals, etc.) with real-time validation.
- **Admin Dashboard**: Secure area for administrators.
- **Authentication**: JWT-based authentication (Login/Signup) using `jose` and `bcryptjs`.
- **Security**: 
  - Middleware-protected routes (`/admin/*`)
  - HTTP Security Headers (HSTS, X-Frame-Options, etc.)
  - Environment variable validation
  - Sanitized logging
- **Database**: MongoDB integration using Mongoose with connection caching.
- **Validation**: Server-side data validation using `zod`.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/)
- **Auth**: [Jose](https://github.com/panva/jose) (JWT) & [Bcrypt.js](https://github.com/dcodeIO/bcrypt.js)
- **Validation**: [Zod](https://zod.dev/)
- **Styling**: Tailwind CSS & React Icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB Instance (Atlas or Local)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/theBrainly/Form.git
   cd survey-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add the following:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secure_random_production_secret
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── actions/        # Server Actions (Form submission, Auth)
├── app/            # Next.js App Router pages
│   ├── (auth)/     # Authentication routes (Login/Signup)
│   ├── (main)/     # Main application routes
│   └── api/        # API Routes (if any)
├── components/     # Reusable React components
├── lib/            # Utilities (DB connection, Auth helpers)
├── models/         # Mongoose Models (Survey, Admin)
└── middleware.ts   # Edge Middleware for route protection
```

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm start`: Runs the built application.
- `npm run lint`: Runs ESLint.

## License

This project is open source and available under the [MIT License](LICENSE).

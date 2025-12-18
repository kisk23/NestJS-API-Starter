# NestJS API Starter

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

A robust [NestJS](https://github.com/nestjs/nest) API starter repository featuring authentication, user management, and bookmarking capabilities. Built with Prisma, PostgreSQL, and Docker.

## Features

- **Authentication**: JWT-based authentication with Passport.
- **User Management**: Sign up, sign in, and profile management.
- **Bookmarking**: Create, read, update, and delete bookmarks.
- **Database**: PostgreSQL integration using Prisma ORM.
- **Containerization**: Docker support for easy database setup.
- **Validation**: Request validation using `class-validator`.

## Tech Stack

- [NestJS](https://nestjs.com/) - A progressive Node.js framework.
- [Prisma](https://www.prisma.io/) - Next-generation Node.js and TypeScript ORM.
- [PostgreSQL](https://www.postgresql.org/) - Open Source Relational Database.
- [Docker](https://www.docker.com/) - Platform for developing, shipping, and running applications.
- [Passport](http://www.passportjs.org/) - Simple, unobtrusive authentication for Node.js.

## Prerequisites

Before running this project, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Docker](https://www.docker.com/) & Docker Compose

## Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd nestjs-api
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

## Environment Variables

Copy the example environment file and update the values as needed:

```bash
cp .env.example .env
```

Ensure your `.env` file contains the following variables:

```env
DATABASE_URL="postgresql://postgres:123@localhost:5434/nest?schema=public"
JWT_SECRET="super-secret"
```

## Running the App

1.  **Start the database container:**

    ```bash
    npm run db:dev:up
    ```

    This command starts a PostgreSQL container mapped to port `5434`.

2.  **Run database migrations:**

    ```bash
    npm run prisma:dev:deploy
    ```

3.  **Start the application:**

    ```bash
    # development
    npm run start

    # watch mode
    npm run start:dev

    # production mode
    npm run start:prod
    ```

    The API will be available at `http://localhost:3000`.

## Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

## Database Commands

- **Start Database**: `npm run db:dev:up`
- **Stop Database**: `npm run db:dev:rm`
- **Reset Database**: `npm run db:dev:reset` (Restarts DB and runs migrations)

## License

This project is [MIT licensed](LICENSE).

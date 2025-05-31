# LeetLab Backend

Welcome to the backend service for LeetLab, a platform for practicing and honing coding skills. This repository contains the server-side logic, API endpoints, and database interactions that power the LeetLab application.

## ✨ Features

- **User Authentication**: Secure JWT-based authentication for user registration and login.
- **Problem Library**: A comprehensive collection of algorithmic problems.
- **In-Browser Code Execution**: Compile and run code written in various languages directly in the browser.
- **Submission Tracking**: Users can track their submission history for every problem.
- **Custom Playlists**: Users can create and manage personalized playlists of coding problems.

## 🛠️ Tech Stack

- **[Node.js](https://nodejs.org/)**: JavaScript runtime environment.
- **[Express.js](https://expressjs.com/)**: Web framework for Node.js.
- **[MongoDB](https://www.mongodb.com/)**: NoSQL database for storing user data, problems, and submissions (Assumed).
- **[Mongoose](https://mongoosejs.com/)**: Object Data Modeling (ODM) library for MongoDB.
- **[JWT (JSON Web Tokens)](https://jwt.io/)**: For securing API endpoints.
- **[Cookie-Parser](https://github.com/expressjs/cookie-parser)**: For handling HTTP cookies.
- **[CORS](https://github.com/expressjs/cors)**: For enabling Cross-Origin Resource Sharing.

## 🚀 Getting Started

Follow these instructions to get a local copy of the backend up and running for development and testing purposes.

### Prerequisites

Make sure you have the following installed on your machine:

- [Node.js](https://nodejs.org/en/download/) (v18.x or higher recommended)
- [npm](https://www.npmjs.com/get-npm) or [yarn](https://classic.yarnpkg.com/en/docs/install/)
- [MongoDB](https://docs.mongodb.com/manual/installation/) (or a MongoDB Atlas account)

### Installation

1.  **Clone the repository:**

    ```sh
    git clone https://github.com/your-username/LeetLab.git
    cd LeetLab/backend
    ```

2.  **Install dependencies:**

    ```sh
    npm install
    # or
    yarn install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the `backend` directory and add the following environment variables. You can use the `.env.example` file as a template.

    ```env
    PORT=8080
    MONGO_URI=your_mongodb_connection_string
    CORS_ORIGIN=*
    ACCESS_TOKEN_SECRET=your_access_token_secret
    ACCESS_TOKEN_EXPIRY=1d
    REFRESH_TOKEN_SECRET=your_refresh_token_secret
    REFRESH_TOKEN_EXPIRY=10d
    ```

4.  **Start the development server:**
    ```sh
    npm run dev
    ```

The server should now be running on `http://localhost:8080` (or the port you specified in your `.env` file).

## 📁 Project Structure

```
src/
├── app.js              # Express app configuration and middleware
├── config/             # Configuration files (e.g., constants)
├── controllers/        # Logic for handling requests
├── db/                 # Database connection logic
├── index.js            # Main entry point of the application
├── middlewares/        # Custom Express middlewares (e.g., auth)
├── models/             # Mongoose schemas and models
├── routes/             # API route definitions
│   ├── auth.routes.js
│   ├── execute.routes.js
│   ├── playlist.routes.js
│   ├── problem.routes.js
│   └── submission.routes.js
└── utils/              # Utility functions and classes
```

## 📝 API Endpoints

The API is versioned under `/api/v1`.

| Method | Endpoint              | Description                               |
| :----- | :-------------------- | :---------------------------------------- |
| `POST` | `/auth/register`      | Register a new user.                      |
| `POST` | `/auth/login`         | Log in a user.                            |
| `GET`  | `/problem/`           | Get a list of all problems.               |
| `GET`  | `/problem/:id`        | Get details for a specific problem.       |
| `POST` | `/execute-code/`      | Execute code against a test case.         |
| `POST` | `/submission/`        | Submit a solution for a problem.          |
| `GET`  | `/submission/:userId` | Get all submissions for a user.           |
| `GET`  | `/playlist/`          | Get all playlists for the logged-in user. |
| `POST` | `/playlist/`          | Create a new playlist.                    |

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

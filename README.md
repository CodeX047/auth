# Authentication API

A comprehensive Node.js Authentication API built with Express, Mongoose, and JWT. This service provides secure user registration, login, email verification, password reset capabilities, and profile management including avatar uploads.

## Demo Video

[Watch the working demo on LinkedIn](https://www.linkedin.com/posts/vishalpatil047_i-recently-built-a-complete-authentication-activity-7444609172404494336-Slii?utm_source=share&utm_medium=member_desktop&rcm=ACoAADGWC1AB0QfZT8SqA3BgMf1fftI-DUvIzbc)

## Features

- **User Authentication:** Secure registration and login using bcrypt and JWT.
- **Email Verification:** Account verification via email using Nodemailer.
- **Token Management:** Access and refresh token generation and handling.
- **Password Recovery:** Forgot password and secure reset password functionality.
- **Profile Management:** Retrieve user profile information and upload avatars.
- **File Uploads:** Integration with Multer and ImageKit for cloud image hosting.

## Technologies Used

- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** [Express.js](https://expressjs.com/)
- **Database:** [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication:** [JSON Web Tokens (JWT)](https://jwt.io/) & [Bcrypt.js](https://www.npmjs.com/package/bcryptjs)
- **Validation:** [Joi](https://joi.dev/)
- **Email Services:** [Nodemailer](https://nodemailer.com/)
- **File Uploads:** [Multer](https://www.npmjs.com/package/multer) & [ImageKit](https://imagekit.io/)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB instance (local or MongoDB Atlas)
- ImageKit account (for avatar uploads)
- SMTP Server details (for email functionality)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/CodeX047/auth.git
   cd auth
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory by copying the example file:
   ```bash
   cp .env.example .env
   ```
   
   Fill in the required variables in the `.env` file:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=your_mongodb_connection_string
   
   JWT_ACCESS_SECRET=your_access_secret
   JWT_ACCESS_EXPIRES_IN=15m
   JWT_REFRESH_SECRET=your_refresh_secret
   JWT_REFRESH_EXPIRES_IN=7d
   
   SMTP_HOST=your_smtp_host
   SMTP_USERNAME=your_smtp_username
   SMTP_PASSWORD=your_smtp_password
   SMTP_FROM_ADDRESS=your_sender_email_address
   
   IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
   IMAGEKIT_PRIVITE_KEY=your_imagekit_private_key
   IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
   ```

## Running the Application

**Development Mode:**
```bash
npm start
```
This runs the application using `node --watch script.js`, automatically restarting the server on file changes.

## API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register a new user |
| GET | `/verify/:token` | Verify user email |
| POST | `/login` | Authenticate user and get tokens |
| POST | `/refresh` | Refresh access token |
| POST | `/logout` | Logout user |
| POST | `/forgot-password`| Request password reset email |
| POST | `/reset-password/:token`| Reset password using token |
| POST | `/upload` | Upload user avatar (multipart/form-data) |
| GET | `/me` | Get current user profile |


## Project Structure

```text
auth/
├── src/
│   ├── app.js               # Express application setup
│   ├── common/              # Shared utilities, middleware, etc.
│   └── modules/             # Feature-based modules
│       ├── auth/            # Auth controllers, routes, services
├── script.js                # Application entry point
├── package.json             # Project dependencies and scripts
└── .env.example             # Example environment variables
```

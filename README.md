# NextAuth - Authentication System

A complete authentication system built with Next.js 15, TypeScript, MongoDB, and Tailwind CSS. This project provides user registration, email verification, login/logout functionality, and protected routes.

## 🚀 Features

- **User Registration** - Sign up with username, email, and password
- **Email Verification** - Secure email verification using hashed tokens
- **User Login/Logout** - JWT-based authentication
- **Protected Routes** - Middleware protection for authenticated routes
- **Password Hashing** - Secure password storage with bcrypt
- **Email Service** - Email notifications using Nodemailer
- **Modern UI** - Responsive design with Tailwind CSS
- **TypeScript** - Full type safety
- **MongoDB Integration** - User data persistence

## 🛠️ Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT, bcryptjs
- **Email:** Nodemailer with Mailtrap
- **HTTP Client:** Axios
- **UI Notifications:** React Hot Toast

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB instance)
- Mailtrap account for email testing

## 🚦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd nextauth
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   domain_name=http://localhost:3000
   ```

4. **Configure email service**

   Update the mailer configuration in `src/helpers/mailer.ts` with your Mailtrap credentials:

   ```typescript
   var transport = nodemailer.createTransporter({
     host: "sandbox.smtp.mailtrap.io",
     port: 2525,
     auth: {
       user: "your_mailtrap_user",
       pass: "your_mailtrap_password",
     },
   });
   ```

## 🏃 Running the Application

1. **Start the development server**

   ```bash
   npm run dev
   ```

2. **Open your browser**

   Navigate to `http://localhost:3000` (or the port shown in terminal)

## 📁 Project Structure

```
nextauth/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── users/
│   │   │       ├── login/route.ts
│   │   │       ├── logout/route.ts
│   │   │       ├── me/route.ts
│   │   │       ├── signup/route.ts
│   │   │       └── verifyemail/route.ts
│   │   ├── login/page.tsx
│   │   ├── profile/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── signup/page.tsx
│   │   ├── verifyemail/page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── dbConfig/
│   │   └── dbConfig.ts
│   ├── helpers/
│   │   ├── getDataFromToken.ts
│   │   └── mailer.ts
│   ├── models/
│   │   └── userModel.js
│   └── middleware.ts
├── public/
├── .env
├── package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication Routes

| Method | Endpoint                 | Description           |
| ------ | ------------------------ | --------------------- |
| POST   | `/api/users/signup`      | Register a new user   |
| POST   | `/api/users/login`       | User login            |
| POST   | `/api/users/logout`      | User logout           |
| GET    | `/api/users/me`          | Get current user data |
| POST   | `/api/users/verifyemail` | Verify user email     |

### Request/Response Examples

**Signup Request:**

```json
POST /api/users/signup
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Login Request:**

```json
POST /api/users/login
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

## 🛡️ Security Features

- **Password Hashing:** Uses bcryptjs with salt rounds
- **JWT Tokens:** Secure session management
- **Email Verification:** Token-based email verification
- **Route Protection:** Middleware guards for authenticated routes
- **Input Validation:** Server-side validation for all inputs
- **Error Handling:** Comprehensive error responses

## 📱 Pages

- **`/`** - Home page
- **`/signup`** - User registration
- **`/login`** - User login
- **`/profile`** - User profile (protected)
- **`/profile/[id]`** - Dynamic user profiles
- **`/verifyemail`** - Email verification

## 🔒 Environment Variables

| Variable      | Description               | Example                                        |
| ------------- | ------------------------- | ---------------------------------------------- |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/` |
| `JWT_SECRET`  | Secret key for JWT tokens | `your-super-secret-jwt-key`                    |
| `domain_name` | Application domain        | `http://localhost:3000`                        |

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed on any platform that supports Node.js:

- Netlify
- Railway
- Heroku
- AWS
- DigitalOcean

## 🧪 Testing

The application includes:

- Email verification flow testing
- Authentication state management
- Protected route access
- Error handling validation

## 📝 Usage Examples

### Creating a New User

1. Navigate to `/signup`
2. Fill in username, email, and password
3. Check your email for verification link
4. Click the verification link
5. Login at `/login`

### Accessing Protected Routes

- All routes under `/profile` require authentication
- Users are redirected to `/login` if not authenticated
- JWT token is stored in httpOnly cookies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

**MongoDB Connection Failed**

- Verify your `MONGODB_URI` in `.env`
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure your MongoDB user has proper permissions

**Email Not Sending**

- Verify Mailtrap credentials in `mailer.ts`
- Check if email service is properly configured
- Look for email service errors in console

**JWT Token Issues**

- Ensure `JWT_SECRET` is set in `.env`
- Clear browser cookies and try again
- Check token expiration settings

**Port Already in Use**

- The app will automatically use the next available port
- Check terminal output for the correct port number

## 🔗 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Mailtrap](https://mailtrap.io/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Built with ❤️ using Next.js and TypeScript**

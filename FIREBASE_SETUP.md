# Firebase Authentication Setup Guide

This project includes a complete Firebase Authentication implementation with custom Tailwind v4 theme.

## 🚀 Quick Start

### 1. Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Authentication:
   - Go to **Authentication** > **Sign-in method**
   - Enable **Email/Password** provider
   - Enable **Google** provider (optional but recommended)

### 2. Get Firebase Configuration

1. Go to **Project Settings** (gear icon) > **General** tab
2. Scroll down to **Your apps** section
3. Click **Add app** > **Web app** (</> icon)
4. Register your app with a nickname
5. Copy the Firebase configuration object

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Run the Application

```bash
# Install dependencies (if not already done)
yarn install

# Start the development server
yarn dev
```

## 🎨 Features

### Authentication
- ✅ Email/Password signup and login
- ✅ Google OAuth authentication
- ✅ Protected routes
- ✅ User session management
- ✅ Automatic logout on session expiry

### Custom Theme (Tailwind v4)
- ✅ Primary color palette (blue)
- ✅ Secondary color palette (slate)
- ✅ Custom typography for headings and body text
- ✅ Proper line heights for readability
- ✅ Dark mode support

### Components
- **Login**: Email/password and Google sign-in
- **Signup**: User registration with validation
- **Dashboard**: Protected user dashboard
- **AuthPage**: Combined login/signup interface
- **ProtectedRoute**: Route protection wrapper

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Custom Tailwind v4 theme
│   ├── layout.tsx           # Root layout with AuthProvider
│   └── page.tsx             # Main page with protected route
├── components/
│   ├── AuthPage.tsx         # Combined auth interface
│   ├── Dashboard.tsx        # User dashboard
│   ├── Login.tsx            # Login component
│   ├── ProtectedRoute.tsx   # Route protection
│   └── Signup.tsx           # Signup component
├── contexts/
│   └── AuthContext.tsx      # Authentication context
├── lib/
│   └── firebase.ts          # Firebase configuration
└── .env.local               # Environment variables (create this)
```

## 🔧 Customization

### Colors
Edit the color variables in `app/globals.css`:

```css
@theme inline {
  --color-primary-500: #3b82f6;    /* Main primary color */
  --color-secondary-500: #64748b;  /* Main secondary color */
}
```

### Typography
Modify font sizes and line heights:

```css
--font-size-h1: 3rem;           /* H1 size */
--font-size-subheading: 1.5rem; /* Subheading size */
--font-size-body: 1rem;         /* Body text size */
```

## 🚨 Important Notes

1. **Never commit `.env.local`** - Add it to `.gitignore`
2. **Firebase rules** - Configure Firestore/Firebase Storage rules as needed
3. **Domain configuration** - Add your production domain to Firebase authorized domains
4. **Google OAuth** - Configure OAuth consent screen for Google sign-in

## 🔗 Useful Links

- [Firebase Documentation](https://firebase.google.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)

## 🐛 Troubleshooting

### Common Issues

1. **"Firebase App named '[DEFAULT]' already exists"**
   - This is normal and handled automatically

2. **"auth/invalid-api-key"**
   - Check your `.env.local` file has correct API key

3. **Google sign-in not working**
   - Ensure Google provider is enabled in Firebase Console
   - Check OAuth consent screen configuration

4. **Styling issues**
   - Make sure Tailwind CSS is properly imported in `globals.css`
   - Check that custom theme variables are defined correctly

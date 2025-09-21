# 🔐 Google OAuth Setup Guide

This guide will help you set up Google Authentication for your Firebase Auth app.

## 📋 Prerequisites

- Firebase project created
- Firebase Authentication enabled
- Basic Firebase configuration completed

## 🚀 Step-by-Step Setup

### 1. **Enable Google Provider in Firebase Console**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to **Authentication** → **Sign-in method**
4. Click on **Google** provider
5. **Toggle ON** the Enable switch
6. Set a **Project support email** (this is required)
7. Click **Save**

### 2. **Configure OAuth Consent Screen**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. **Important**: Make sure you select the same project as your Firebase project
3. Navigate to **APIs & Services** → **OAuth consent screen**

#### For External Users (Recommended for most apps):
1. Choose **External** user type
2. Click **Create**

#### Fill in App Information:
- **App name**: Your application name (e.g., "My Firebase Auth App")
- **User support email**: Your email address
- **App logo**: Optional (you can skip for now)
- **App domain**: 
  - **Application home page**: `http://localhost:3000` (for development)
  - **Application privacy policy**: Optional
  - **Application terms of service**: Optional
- **Authorized domains**: Add `localhost` for development
- **Developer contact information**: Your email address

3. Click **Save and Continue**

#### Scopes (Step 2):
- Keep the default scopes for now
- Click **Save and Continue**

#### Test Users (Step 3):
- Add test users if needed (optional for development)
- Click **Save and Continue**

#### Summary (Step 4):
- Review your settings
- Click **Back to Dashboard**

### 3. **Configure OAuth 2.0 Client IDs**

1. In Google Cloud Console, go to **APIs & Services** → **Credentials**
2. Click **+ CREATE CREDENTIALS** → **OAuth 2.0 Client ID**
3. Choose **Web application**
4. Give it a name (e.g., "Firebase Web Client")
5. **Authorized JavaScript origins**:
   - Add: `http://localhost:3000` (for development)
   - Add your production domain when you deploy
6. **Authorized redirect URIs**:
   - Add: `http://localhost:3000/__/auth/handler` (for development)
   - Add: `https://yourdomain.com/__/auth/handler` (for production)
7. Click **Create**
8. **Copy the Client ID** (you'll need this later)

### 4. **Update Firebase Configuration (Optional)**

If you want to use a custom Google OAuth client ID:

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Click on **Google** provider
3. In **Web SDK configuration**, click **Edit**
4. Paste your **Client ID** from step 3
5. Click **Save**

### 5. **Test Your Setup**

1. Make sure your `.env.local` file has the correct Firebase configuration
2. Run your app: `yarn dev`
3. Try both Google authentication methods:
   - **Popup method**: Opens Google sign-in in a popup window
   - **Redirect method**: Redirects to Google and back to your app

## 🔧 Troubleshooting

### Common Issues:

#### 1. **"Error 400: redirect_uri_mismatch"**
- **Solution**: Make sure your redirect URIs in Google Cloud Console match exactly
- Add `http://localhost:3000/__/auth/handler` for development

#### 2. **"This app isn't verified"**
- **Solution**: This is normal for development. Click "Advanced" → "Go to [app name] (unsafe)"
- For production, you'll need to verify your app with Google

#### 3. **"Access blocked: This app's request is invalid"**
- **Solution**: Check that your OAuth consent screen is properly configured
- Make sure the project in Google Cloud Console matches your Firebase project

#### 4. **Popup blocked by browser**
- **Solution**: Use the redirect method instead, or allow popups for localhost

#### 5. **"The OAuth client was not found"**
- **Solution**: Make sure you're using the correct Client ID in Firebase Console

### Development vs Production:

#### Development:
- Use `http://localhost:3000` for origins and redirect URIs
- External user type is fine for testing

#### Production:
- Use your actual domain (e.g., `https://myapp.com`)
- Consider switching to Internal user type if you have Google Workspace
- Complete app verification process with Google

## 🎯 Features Implemented

Your app now includes:

✅ **Email/Password Authentication**
✅ **Google OAuth (Popup method)**
✅ **Google OAuth (Redirect method)**
✅ **User session management**
✅ **Protected routes**
✅ **Custom Tailwind v4 theme**

## 📱 Usage in Your App

Users can now sign in using:
1. **Email and Password**
2. **Google (Popup)** - Opens in a popup window
3. **Google (Redirect)** - Redirects to Google and back

Both Google methods will automatically create a user account if it doesn't exist, or sign in if it does.

## 🔗 Useful Links

- [Firebase Google Auth Documentation](https://firebase.google.com/docs/auth/web/google-signin)
- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [OAuth Consent Screen Guide](https://developers.google.com/identity/protocols/oauth2/openid-connect#consent-screen)

## 🎉 Next Steps

Once Google OAuth is working:

1. **Add more providers** (GitHub, Twitter, Facebook)
2. **Implement user profile management**
3. **Add role-based access control**
4. **Set up email verification**
5. **Add password reset functionality**

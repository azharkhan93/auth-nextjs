# 🔑 Get Your Complete App ID

## Your Current Firebase Credentials:
- **Project ID**: `fir-auth-af2aa`
- **API Key**: `AIzaSyDEfHR3drtFcKlPnCMPbf0MmwegRKZErlI`
- **Project Number**: `1075083937357`
- **Support Email**: `azhrkhn9@gmail.com`

## 🚀 To Get Your Complete App ID:

### Step 1: Go to Firebase Console
1. Visit: https://console.firebase.google.com/
2. Select your project: **fir-auth-af2aa**

### Step 2: Get App Configuration
1. Click the **gear icon** (⚙️) → **Project settings**
2. Scroll down to **"Your apps"** section
3. **If you see a web app already**:
   - Click on it
   - Copy the `appId` from the config object
4. **If no web app exists**:
   - Click **"Add app"** → **Web app** (</> icon)
   - Give it a nickname (e.g., "Firebase Auth App")
   - Click **"Register app"**
   - Copy the `appId` from the config object

### Step 3: Update Your .env.local
Your `.env.local` file is already created with most credentials. You just need to:

1. Open `.env.local` file
2. Replace `your_app_id_here` with your actual App ID
3. Save the file

### Example of Complete .env.local:
```bash
# Firebase Configuration for fir-auth-af2aa project
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDEfHR3drtFcKlPnCMPbf0MmwegRKZErlI
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=fir-auth-af2aa.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=fir-auth-af2aa
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=fir-auth-af2aa.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1075083937357
NEXT_PUBLIC_FIREBASE_APP_ID=1:1075083937357:web:YOUR_ACTUAL_APP_ID_HERE
```

### Step 4: Enable Authentication
1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable **Email/Password** provider
3. Enable **Google** provider (optional but recommended)

### Step 5: Test Your App
```bash
yarn dev
```

Your app should now work with Firebase Authentication! 🎉

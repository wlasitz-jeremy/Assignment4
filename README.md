# App Name: CardFolio
A mobile application for organizing and sorting TCG collections. The application was built with React Expo and integrates features such as Supabase authentication, log-in and sign-up forms, and signout.

## Team: 
    Dylan Carson
    Benjamin Gataric
    Devon Huynh
    Jeremy Wlasitz

## Features:
- Expo / React Native
- Supabase
- Zod
- Navigation

## Setup
1. Clone Repository
    - Open Git Bash in terminal
    - "git clone [repo-url]"
    - "cd [Assignment4]"

2. Install Dependencies
    - Open Git Bash in terminal
    - "npm install"

## File Structure
src/
  app/                     # Expo Router screens
    _layout.tsx            # Root layout (session check / route protection)
    welcome.tsx            # Landing screen
    login.tsx              # Sign-in screen
    signUp.tsx             # Sign-up screen
    settings.tsx           # Settings (sign-out)
    burgerMainMenu.tsx, CardInfo.tsx, shop.tsx, shopLocation.tsx
    (tabs)/                # Protected area (authenticated users only)
      _layout.tsx
      index.tsx, cardScanner.tsx, universalSearch.tsx
      collections/         # collectionsIndex, decks, explore
  components/              # Reusable UI (AccountForm, NavigationBar, CardBox, etc.)
  constants/               # Theme and static data
  context/
    AuthContext.tsx        # Supabase session state and auth methods
    UserContext.tsx        # User data
  hooks/                   # Theme hooks
  lib/
    supabase.ts            # Supabase client (reads env variables)
    storage.ts             # Session storage helper
  schema/
    authenticationSchema.ts  # Zod schema for sign-in
    registrationSchema.ts    # Zod schema for sign-up
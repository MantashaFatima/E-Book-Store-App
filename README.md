# E-Book Store Mobile App

A React Native mobile application built with Expo, converted from the original React.js E-Book Store assignment.

## Features

* Browse E-Books
* Search Books by Title
* View Book Details
* Continue Reading Functionality
* Chapter Navigation
* Font Size Adjustment
* Responsive UI for Different Screen Sizes
* Clean and User-Friendly Interface

## Tech Stack

* React Native
* Expo
* React Navigation
* JavaScript (ES6+)
* React Hooks

## Project Structure

```
EbookStoreRN/
├── assets/
├── components/
│   ├── BookCard.jsx
│   ├── Header.jsx
│   └── SearchBar.jsx
├── screens/
│   ├── HomeScreen.jsx
│   ├── BookDetailsScreen.jsx
│   └── BookReaderScreen.jsx
├── data/
│   └── books.js
├── App.js
└── package.json
```

## Installation

Clone the repository:

```bash
git clone https://github.com/MantashaFatima/E-Book-Store-App.git
```

Navigate to the project folder:

```bash
cd EbookStoreRN
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npx expo start
```

## Build APK

### Preview APK

```bash
eas build --platform android --profile preview
```

### Production Build

```bash
eas build --platform android --profile production
```

## Screens

### Home Screen

* Displays all available books
* Search functionality

### Book Details Screen

* Book information
* Continue Reading button

### Book Reader Screen

* Read chapters
* Change font size
* Navigate between chapters

## GitHub Repository

https://github.com/MantashaFatima/E-Book-Store-App

## Author

**Mantasha Fatima**

Software Developer

React.js | React Native | Next.js | TypeScript | Expo | .NET

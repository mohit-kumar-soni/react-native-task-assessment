Author

Mohit Kumar Soni

Android & React Native Developer

React Native Post Search App

A simple React Native application that fetches posts from an API, allows real-time searching by title, and saves the user's search history using AsyncStorage.

🚀 Features

Fetch posts from API

Display posts using FlatList

Real-time search by title

Save search text using AsyncStorage

Auto-restore search on app restart

Error handling for network issues

Empty state message

Reusable PostCard component

Clean folder structure

🛠 Tech Stack

React Native (Expo SDK 54)

TypeScript

AsyncStorage

Fetch API

⚙️ Installation

Clone the repo:

git clone <your-github-repo-link>

Go to project folder:

cd myPostApp

Install dependencies:

npm install

Run the app:

npx expo start

📱 How It Works

App fetches posts from API

User types in search box

Posts filter instantly

Search text is saved

On restart, search auto-fills

❗ Error Handling

If internet is off:

Unable to fetch posts. Check your network connection.

If no results:

No posts found.

📌 React Native Version

React Native 0.74.x (via Expo SDK 54)

📚 Libraries Used

@react-native-async-storage/async-storage

expo
This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

# 📝 React Notes Keeper
A simple **Note Keeper App** built with **React + Tailwind CSS**
It allows users to **add**, **edit**, **delete**, and **copy** notes, with all notes saved to **localStorage**.

## ✨ Features
-  **Add Notes**: Enter a title and content to create a note.
-  **Edit Notes**: Click **Edit** on any note to update its title or content.
-  **Delete Notes**: Remove unwanted notes.
-  **Copy Content**: One-click copy of a note’s content to the clipboard, highlighting the text visually.
-  **Local Storage**: Notes remain saved even after refreshing or closing the browser.
-  **Responsive UI**: Built with Tailwind CSS for a clean, mobile-friendly design.

## 🛠 Tech Stack
- **React + Vite**
- **Tailwind CSS**
- **localStorage** 
- **JavaScript**

## 💡 How to Use

**1.Add a Note**
Type a title and some content, then click Add.

**2.Edit a Note**
Click Edit on a card.
The note data will load back into the input fields.
Make changes and click Update.

**3.Delete a Note**
Click Delete to remove it permanently.

**4.Copy a Note**
Click Copy to copy the note's content to the clipboard.
The text will highlight  to confirm.

## Live Demo

[Click Here to view Project](https://keeper-note-app1.netlify.app/)

## Challenges & Solutions

**1.Clipboard Copy & Highlight** = Used navigator.clipboard.writeText with document.createRange() and window.getSelection() to programmatically highlight copied content.

**2.Node Version Error (Vite requires Node 20+)** = Upgraded Node.js from 18 → 20 using official installer (nvm/Windows MSI).

## Installation & Setup

# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Github Link
 ``` bash
 git : https://github.com/Harshkumarsonkar28/Keeper_Note_App.git
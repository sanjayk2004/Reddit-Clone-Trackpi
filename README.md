# Threadly: Reddit-inspired homepage with dark mode

## Overview and objective
TrackPi Internship Technical Round assignment: recreate a social homepage with a persistent light/dark theme. This is a frontend demo using fictional sample data, not a production Reddit application.

## Features
Six posts, voting, comments, sharing, search, create post, save/hide, community filters, join buttons, menus, toasts, responsive layout and persistent theme.

## Technologies
HTML5, CSS3, vanilla JavaScript (ES6+). No dependencies.

## Structure
    index.html
    css/style.css
    js/theme.js    applies the saved theme before first paint
    js/posts.js    sample data
    js/script.js   rendering and interactions
    assets/        icons and images

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Implementation details
- Colors are CSS variables, switched by `data-theme` on `<html>`.
- The theme is saved in `localStorage` inside `try/catch`.
- The feed is rendered from one data array; user text is escaped.
- Only the theme persists. Posts, votes, comments and joins reset on refresh.

## Challenges and solutions
Replace these with your own experience before submitting. Technical points handled:
- Theme flash on load: a small script runs in `<head>`.
- Unsafe user input: text is escaped before rendering.
- Opposite votes: one `vote` value (-1, 0, 1) per post.

## Screenshots
_Add `screenshot-light.png`, `screenshot-dark.png` and `screenshot-mobile.png` here._

## Future improvements
Persist posts and votes, choose a community when posting, nested comments.

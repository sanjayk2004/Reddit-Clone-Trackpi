# Reddit Clone with Dark Mode

A responsive Reddit-inspired homepage built for the TrackPi Internship Technical Round.

**Live demo:** https://reddit2026.netlify.app

> This is a frontend demo using sample data. It is not a production application and is not affiliated with Reddit, Inc.

## Objective

Build a social media homepage with a post feed, interaction buttons and a light/dark theme that persists after refresh.

## Features

- Post feed with voting, comments and sharing
- Search and post creation
- Sidebar navigation, dropdown menus and notifications
- Light and dark themes with a saved preference
- Layouts for desktop, tablet and mobile

## Technologies

- HTML5, CSS3 and vanilla JavaScript (ES6+)
- Reddit Sans font and Lucide icons
- Netlify for hosting
- No frontend frameworks or build tools

## My Approach

1. Built the page structure: navbar, sidebars and feed.
2. Kept sample post data separate from the interaction logic.
3. Used CSS variables so one `data-theme` attribute changes all theme colors.
4. Rendered posts with JavaScript from a data array.
5. Used media queries to adapt the layout for smaller screens.

## Challenges and Solutions

| Challenge | Solution |
|---|---|
| Wrong theme flashing on page load | Applied the saved theme with a script in `<head>` |
| Voting both ways on one post | Stored a single vote value: -1, 0 or 1 |
| Unsafe text typed by users | Escaped the text before displaying it |
| Share button misaligned on phones | Gave it equal width and height and centred the icon |
| No theme button on phones | Showed it in the mobile header |

## Project Structure

```text
index.html
css/style.css
js/theme.js     # Applies and saves the theme
js/posts.js     # Sample data
js/script.js    # Rendering and interactions
assets/         # Icons and images
```

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/sanjayk2004/Reddit-Clone-Trackpi-.git
   ```
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension.

## Limitations

- No backend or user login.
- Posts, votes and comments reset on refresh.

## Future Improvements

- Save posts, votes and comments
- Add user authentication and a backend
- Add nested comment replies

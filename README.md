# Farewell Card Game - React Version

A React.js version of the farewell card game where you can reveal actor images by clicking on numbered cards.

## Setup Instructions

1. Install dependencies:
   ```
   npm install
   ```

2. Add your actor images to the `public/images/` folder
   - Required files: actor1.jpg through actor10.jpg
   - Supported formats: jpg, png, gif, webp
   - The app comes with 10 built-in cards that expect these filenames

3. Start the development server:
   ```
   npm start
   ```

## How to Use

1. The app loads with 10 built-in cards (numbered 1-10)
2. Click on any card to reveal the associated actor image with a blast effect
3. Use the × button on cards to remove them
4. Click "Add Card" to create additional custom cards
5. Click "Reset Cards" to restore all original cards

## Project Structure

- `src/App.js` - Main application component
- `src/components/Card.js` - Individual card component
- `src/components/Popup.js` - Image popup component
- `src/components/BlastEffect.js` - Blast animation component
- `public/images/` - Place your actor images here

## Adding Images

Simply place your actor images in the `public/images/` folder and reference them by filename when creating cards. The app will automatically load them from this location.
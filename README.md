# RanSort

Fast, browser-based random list shuffler.

Live Demo: https://komboamina.github.io/RanSort/

## Visual Preview

![Screenshot of the application running in a desktop browser.](assets/screenshot.png)

## Background

RanSort originated from a graphic design project: a 2027 calendar featuring six motorcycle and scooter models. I needed to determine the order in which the models would appear and decided to build a small application to randomise them.

So I developed RanSort as a reusable utility for shuffling lists and organising other tasks that benefit from random ordering.

## Features

- Live List Parsing: Automatically splits newline-separated text, trims extra whitespace, and ignores blank lines as you type or paste.
- Unbiased Randomization: Shuffles list items on demand and tracks the total number of shuffles performed in the current session.
- One-Click Clipboard Copy: Copies the shuffled items back as clean, plain-text lines (without list numbers) ready to paste anywhere.
- Instant Reset & Clear Controls: Lets users restore the starter sample list (Default) or wipe the workspace clean (Empty).

### Privacy
- Does not save/connect to a third party.
- Anything you type into the form will disappear on page refresh.
- Information in the list is not visible to other tabs, programs or the internet.

## Development and Design Decisions

1. Deliberately Stateless Architecture: RanSort keeps all data in memory with zero cookies, localStorage, or databases—making it a fast, privacy-preserving scratchpad with no setup or persistence overhead.
2. Fisher-Yates Shuffle Algorithm: Implemented an in-place Fisher-Yates shuffle rather than naive array sorting so every permutation has an equal probability.
3. Safe DOM Rendering: Output items are constructed with DocumentFragment and textContent rather than raw string concatenation into innerHTML, preventing pasted HTML characters from breaking the page.
4. Zero-Build Lightweight Stack: The app uses vanilla ES6+ JavaScript, semantic HTML5, Water.css, and native CSS Grid (auto-fit and minmax) with zero npm build steps or heavy frameworks.

## File Structure & How To Run

### Files
1. index.html -> contains the DOM and imports styling and script files.
2. assets/scripts.js -> contains all javascript globals, functions and default function calls.
3. assets/styles.css -> contains all native CSS styling.
4. assets/screenshot.png -> application screenshot.

### Local Usage
Because RanSort uses no build tools or backend dependencies, any user may clone/download the files and use them offline by opening index.html in their browser.

## License
This project is provided under the MIT License.

## Acknowledgements
Water.css - https://watercss.kognise.dev

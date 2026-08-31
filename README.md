# AlgoViz — Algorithm Playground

## Open / Wildcard Category

AlgoViz belongs in the **Open / Wildcard** category because it is an interactive **algorithm visualizer and simulator** rather than a conventional CRUD/web application.

It provides:

- Sorting simulation
- Searching simulation
- Graph traversal simulation
- Step-by-step algorithm execution
- Live complexity information
- Operation counters
- Pause/resume controls
- Random test-data generation
- Visual explanation of the current operation

The project converts abstract algorithmic operations into a visual simulation that can be explored interactively.

## Zero Dependencies

AlgoViz intentionally uses **zero third-party dependencies**.

There is:

- No React
- No Vue
- No Angular
- No Bootstrap
- No Tailwind
- No jQuery
- No Chart.js
- No D3.js
- No npm packages
- No CDN imports
- No external API
- No Python package
- No backend server

The complete application is built with:

1. HTML5
2. CSS3
3. Vanilla JavaScript
4. Native browser Web APIs

This means the project can run offline after the files are copied to a computer.

## Run

### Simplest method

Open `index.html` directly in a modern browser.

### VS Code

Open the project folder in VS Code and open `index.html` in a browser.

No installation command is required.

## Features

### Sorting
- Bubble Sort
- Selection Sort
- Insertion Sort

### Searching
- Linear Search
- Binary Search

### Graph algorithms
- Breadth-First Search (BFS)
- Depth-First Search (DFS)

### UI
- Responsive dashboard
- Animation speed control
- Pause/resume
- Reset
- Randomize
- Target input for searching
- Step counter
- Comparison counter
- Swap counter
- Complexity panel
- Live algorithm explanation

## Project Structure

```text
AlgoViz/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Why Zero Dependencies Matters

Using no external libraries makes the demo:

- Easy to audit
- Fast to load
- Portable
- Offline-capable
- Easy for judges to run
- Free from package/version conflicts

The algorithm engine is implemented directly in JavaScript. The browser DOM and SVG APIs provide the visualization layer.

## Hackathon Pitch

> "AlgoViz is a zero-dependency algorithm playground that makes algorithms visible. Instead of reading about sorting, searching and graph traversal, users can watch every comparison, swap and visit happen in real time."

## Future Scope

Possible extensions include:

- Pathfinding visualizer
- A* algorithm
- Maze generator
- Compression simulator
- CPU scheduling simulator
- Memory allocation visualizer
- Custom pseudocode interpreter
- Export/shareable simulations
- More graph algorithms

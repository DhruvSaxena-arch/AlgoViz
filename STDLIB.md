# Standard Library / Built-in APIs

## AlgoViz — Zero-Dependency Architecture

AlgoViz does not use any third-party libraries, frameworks, packages, or external APIs.

The project is built entirely with standard web technologies and APIs provided by modern browsers.

## Technologies Used

### HTML5

HTML5 provides the structure of the application.

Used for:

* Page layout
* Forms
* Buttons
* Select menus
* Input controls
* Sections and cards
* Accessibility attributes

Main file:

```text
index.html
```

---

### CSS3

CSS3 is used for the complete visual design and responsive layout.

Used for:

* Dark UI
* Responsive design
* Flexbox
* CSS Grid
* Gradients
* Animations and transitions
* Buttons and cards
* Algorithm bars
* Status indicators

Main file:

```text
style.css
```

No CSS framework such as Bootstrap or Tailwind is used.

---

### Vanilla JavaScript

The algorithm engine is written entirely in standard JavaScript.

Main file:

```text
script.js
```

JavaScript is responsible for:

* Algorithm implementation
* Step generation
* Visualization state
* Animation timing
* User interaction
* Statistics
* Random data generation
* DOM manipulation

## Algorithms Implemented

### Sorting

#### Bubble Sort

Repeatedly compares adjacent elements and swaps them when they are in the wrong order.

```text
Average Time: O(n²)
Worst Time:   O(n²)
Space:        O(1)
```

#### Selection Sort

Finds the minimum element in the unsorted region and moves it to the correct position.

```text
Average Time: O(n²)
Worst Time:   O(n²)
Space:        O(1)
```

#### Insertion Sort

Builds a sorted section by inserting each new element into its appropriate position.

```text
Best Time:    O(n)
Average Time: O(n²)
Worst Time:   O(n²)
Space:        O(1)
```

---

### Searching

#### Linear Search

Checks each element sequentially until the target is found.

```text
Best Time:    O(1)
Average Time: O(n)
Worst Time:   O(n)
Space:        O(1)
```

#### Binary Search

Searches a sorted array by repeatedly dividing the search interval in half.

```text
Best Time:    O(1)
Average Time: O(log n)
Worst Time:   O(log n)
Space:        O(1)
```

AlgoViz automatically prepares the data in sorted order before demonstrating Binary Search.

---

### Graph Traversal

#### Breadth-First Search (BFS)

Uses a queue-based approach to explore nodes level by level.

```text
Time:  O(V + E)
Space: O(V)
```

#### Depth-First Search (DFS)

Explores as deeply as possible before backtracking.

```text
Time:  O(V + E)
Space: O(V)
```

---

# Browser APIs Used

AlgoViz uses only APIs that are already available in modern web browsers.

## DOM API

The Document Object Model is used to create and update interface elements dynamically.

Examples include:

```javascript
document.getElementById()
document.createElement()
element.classList.add()
element.appendChild()
element.textContent
```

The DOM API allows AlgoViz to update the visualization after every algorithmic step.

---

## Event API

Browser events are used to respond to user actions.

Examples:

```javascript
addEventListener()
```

Used for:

* Start button
* Pause button
* Reset button
* Randomize button
* Algorithm selection
* Speed control
* Target input

---

## Timer API

The browser's timer functionality is used to animate algorithm execution.

AlgoViz uses:

```javascript
setTimeout()
clearTimeout()
```

This allows each algorithm step to be displayed at a controllable speed.

---

## Math API

JavaScript's built-in `Math` object is used for random test data.

Example:

```javascript
Math.random()
Math.floor()
Math.max()
```

This allows AlgoViz to generate different input arrays without any external random-data library.

---

## Array API

JavaScript's native Array functionality is used throughout the algorithm engine.

Examples:

```javascript
Array.from()
array.sort()
array.includes()
array.push()
array.pop()
array.shift()
```

These built-in operations support data generation and algorithm simulation.

---

## Set API

The native JavaScript `Set` object is used by graph traversal algorithms to track visited nodes.

Example:

```javascript
const visited = new Set();
```

This prevents nodes from being processed repeatedly.

---

## SVG API

The browser's native SVG functionality is used to draw the graph visualization.

AlgoViz creates SVG elements directly using:

```javascript
document.createElementNS()
```

The graph nodes and edges are therefore rendered without using libraries such as D3.js.

---

# Dependency Policy

AlgoViz intentionally avoids third-party dependencies.

## Not Used

```text
React
Vue
Angular
jQuery
Bootstrap
Tailwind CSS
D3.js
Chart.js
Three.js
Node.js packages
npm
Webpack
Vite
External APIs
CDN resources
Python packages
Backend frameworks
```

## Used

```text
HTML5
CSS3
Vanilla JavaScript
DOM API
SVG API
Timer API
Math API
Array API
Set API
```

# Verification

The project can be verified by inspecting the source files.

There is no:

```text
package.json
package-lock.json
node_modules/
requirements.txt
```

There are also no external `<script src="...">` or `<link href="...">` dependencies.

The only project files required are:

```text
AlgoViz/
├── index.html
├── style.css
├── script.js
├── README.md
└── stdlib.md
```

# Offline Capability

Because AlgoViz does not load external libraries, APIs, fonts, images, or services, the application can operate without an internet connection.

The user can open:

```text
index.html
```

directly in a modern browser.

No installation command is required.

# Why This Architecture?

The zero-dependency architecture provides several advantages:

1. **Portability** — the project can be copied to another computer easily.
2. **Reliability** — there are no package-version conflicts.
3. **Performance** — there is no framework or library loading overhead.
4. **Offline operation** — the application does not require an internet connection.
5. **Transparency** — the algorithm implementation can be inspected directly.
6. **Hackathon friendliness** — judges can run the project without installing a development environment.

# Future Standard-API Extensions

The same architecture can be extended using browser-native capabilities such as:

* Canvas API for advanced visualizations
* Web Workers for background algorithm execution
* Web Storage API for saving user experiments
* File API for importing custom datasets
* Web Audio API for optional algorithm sound visualization
* SVG for advanced graph and pathfinding visualizations

These extensions can preserve the project's zero-third-party-dependency principle.

---

## Summary

**AlgoViz achieves zero dependencies by implementing its algorithm engine and visualization layer directly with JavaScript and native browser APIs.**

No external framework, package manager, library, server, or API is required.

> **If the browser can provide it, AlgoViz builds it natively.**

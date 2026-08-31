const $ = id => document.getElementById(id);

const algorithm = $("algorithm");
const target = $("target");
const speed = $("speed");
const visualizer = $("visualizer");
const statusEl = $("status");
const actionEl = $("action");
const explanationEl = $("explanationText");

let data = [];
let original = [];
let steps = [];
let stepIndex = 0;
let timer = null;
let paused = false;
let running = false;
let stats = { comparisons: 0, swaps: 0 };

const INFO = {
  bubble: {
    name: "Bubble Sort", best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    desc: "Repeatedly compares adjacent values and swaps them when they are in the wrong order.",
    subtitle: "Adjacent comparisons move large values toward the end.",
  },
  selection: {
    name: "Selection Sort", best: "O(n²)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    desc: "Finds the smallest remaining value and places it at the next sorted position.",
    subtitle: "The minimum value is selected for each position.",
  },
  insertion: {
    name: "Insertion Sort", best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)",
    desc: "Builds a sorted section by inserting each new value into its correct position.",
    subtitle: "Each value is inserted into the sorted prefix.",
  },
  linear: {
    name: "Linear Search", best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)",
    desc: "Checks values one by one until the target is found or the array ends.",
    subtitle: "Scan from left to right.",
  },
  binary: {
    name: "Binary Search", best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(1)",
    desc: "Searches a sorted array by repeatedly discarding half of the remaining range.",
    subtitle: "The search interval is halved after each comparison.",
  },
  bfs: {
    name: "Breadth-First Search", best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)", space: "O(V)",
    desc: "Explores a graph level by level using a queue.",
    subtitle: "Visit neighbors before moving deeper.",
  },
  dfs: {
    name: "Depth-First Search", best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)", space: "O(V)",
    desc: "Explores as far as possible along a branch before backtracking.",
    subtitle: "Go deep first, then backtrack.",
  }
};

function randomArray() {
  return Array.from({length: 22}, () => Math.floor(Math.random() * 90) + 8);
}

function renderBars(highlight = {}) {
  visualizer.innerHTML = "";
  const max = Math.max(...data, 1);
  data.forEach((value, i) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = `${Math.max(8, (value / max) * 88)}%`;
    if (highlight.compare?.includes(i)) bar.classList.add("compare");
    if (highlight.swap?.includes(i)) bar.classList.add("swap");
    if (highlight.sorted?.includes(i)) bar.classList.add("sorted");
    if (highlight.found?.includes(i)) bar.classList.add("found");
    if (highlight.dim?.includes(i)) bar.classList.add("dim");
    const label = document.createElement("span");
    label.textContent = value;
    bar.appendChild(label);
    visualizer.appendChild(bar);
  });
}

function resetStats() {
  stats = { comparisons: 0, swaps: 0 };
  $("stepCount").textContent = "0";
  $("compareCount").textContent = "0";
  $("swapCount").textContent = "0";
}

function setStatus(text, cls="idle") {
  statusEl.textContent = text;
  statusEl.className = `status ${cls}`;
}

function updateInfo() {
  const info = INFO[algorithm.value];
  $("infoName").textContent = info.name;
  $("infoDescription").textContent = info.desc;
  $("best").textContent = info.best;
  $("average").textContent = info.average;
  $("worst").textContent = info.worst;
  $("space").textContent = info.space;
  $("visualTitle").textContent = algorithm.value === "bfs" || algorithm.value === "dfs" ? "Graph Visualizer" : "Array Visualizer";
  $("visualSubtitle").textContent = info.subtitle;
  $("targetWrap").style.display = ["linear","binary"].includes(algorithm.value) ? "grid" : "none";
  $("graphLegend").classList.toggle("hidden", !["bfs","dfs"].includes(algorithm.value));
}

function generateSteps() {
  const type = algorithm.value;
  if (type === "bubble") return bubbleSteps();
  if (type === "selection") return selectionSteps();
  if (type === "insertion") return insertionSteps();
  if (type === "linear") return linearSteps();
  if (type === "binary") return binarySteps();
  return graphSteps(type);
}

function bubbleSteps() {
  const a = [...data], s = [], n = a.length;
  for (let end=n-1; end>0; end--) {
    let changed = false;
    for (let j=0; j<end; j++) {
      s.push({kind:"compare", indices:[j,j+1], action:`Compare ${a[j]} and ${a[j+1]}.`, explanation:`Bubble Sort checks adjacent values. If the left value is larger, they must swap.`});
      if (a[j] > a[j+1]) {
        [a[j],a[j+1]]=[a[j+1],a[j]];
        s.push({kind:"swap", indices:[j,j+1], values:[...a], action:`Swap ${a[j+1]} and ${a[j]}.`, explanation:`The larger value moves one position toward the end of the unsorted region.`});
      }
      if (j === end-1) changed = changed || a[j] > a[j+1];
    }
    s.push({kind:"sorted", indices:[end], values:[...a], action:`Position ${end+1} is finalized.`, explanation:`After this pass, the largest remaining value is in its final position.`});
  }
  s.push({kind:"done", values:[...a], action:"Array sorted!", explanation:"Every element is now in ascending order."});
  return s;
}

function selectionSteps() {
  const a=[...data], s=[];
  for(let i=0;i<a.length-1;i++){
    let min=i;
    for(let j=i+1;j<a.length;j++){
      s.push({kind:"compare",indices:[min,j],action:`Compare ${a[min]} with ${a[j]}.`,explanation:`Selection Sort searches the unsorted region for the smallest value.`});
      if(a[j]<a[min]) min=j;
    }
    if(min!==i){
      const x=a[i], y=a[min]; [a[i],a[min]]=[a[min],a[i]];
      s.push({kind:"swap",indices:[i,min],values:[...a],action:`Place ${a[i]} at position ${i+1}.`,explanation:`The smallest value found in the remaining region is moved to the front.`});
    }
    s.push({kind:"sorted",indices:[i],values:[...a],action:`Position ${i+1} is finalized.`,explanation:`The first ${i+1} values are now in their final positions.`});
  }
  s.push({kind:"done",values:[...a],action:"Array sorted!",explanation:"Selection Sort has placed every minimum value correctly."});
  return s;
}

function insertionSteps() {
  const a=[...data], s=[];
  for(let i=1;i<a.length;i++){
    let j=i;
    s.push({kind:"compare",indices:[j-1,j],action:`Take ${a[j]} and compare it with ${a[j-1]}.`,explanation:`Insertion Sort assumes the left side is sorted and inserts the new value into it.`});
    while(j>0 && a[j]<a[j-1]){
      [a[j],a[j-1]]=[a[j-1],a[j]];
      s.push({kind:"swap",indices:[j-1,j],values:[...a],action:`Shift ${a[j+1] ?? a[j]} left into the sorted region.`,explanation:`The smaller value moves left until it reaches its correct position.`});
      j--;
      if(j>0) s.push({kind:"compare",indices:[j-1,j],action:`Compare ${a[j-1]} and ${a[j]}.`,explanation:`Continue moving left while the new value is smaller.`});
    }
    s.push({kind:"sorted",indices:Array.from({length:i+1},(_,k)=>k),values:[...a],action:`First ${i+1} positions are sorted.`,explanation:`The sorted prefix grows by one element.`});
  }
  s.push({kind:"done",values:[...a],action:"Array sorted!",explanation:"The complete array is sorted by insertion."});
  return s;
}

function linearSteps() {
  const a=[...data], t=Number(target.value), s=[];
  for(let i=0;i<a.length;i++){
    s.push({kind:"compare",indices:[i],action:`Check ${a[i]} against target ${t}.`,explanation:`Linear Search examines each element in order.`});
    if(a[i]===t){
      s.push({kind:"found",indices:[i],values:[...a],action:`Found ${t} at position ${i+1}!`,explanation:"The target matches the current element, so the search stops."});
      return s;
    }
  }
  s.push({kind:"done",values:[...a],action:`${t} was not found.`,explanation:"Every element was checked without finding the target."});
  return s;
}

function binarySteps() {
  const a=[...data].sort((x,y)=>x-y), t=Number(target.value), s=[];
  data=[...a];
  let lo=0, hi=a.length-1;
  while(lo<=hi){
    const mid=Math.floor((lo+hi)/2);
    s.push({kind:"compare",indices:[mid],dim:Array.from({length:a.length},(_,i)=>i).filter(i=>i<lo||i>hi),action:`Check middle value ${a[mid]} against ${t}.`,explanation:`Binary Search checks the middle and discards the half that cannot contain the target.`});
    if(a[mid]===t){
      s.push({kind:"found",indices:[mid],values:[...a],action:`Found ${t} at position ${mid+1}!`,explanation:"The middle value is the target."});
      return s;
    }
    if(a[mid]<t) lo=mid+1; else hi=mid-1;
  }
  s.push({kind:"done",values:[...a],action:`${t} was not found.`,explanation:"The search interval became empty."});
  return s;
}

function graphSteps(type) {
  // Fixed graph gives a stable, easy-to-explain demo.
  const graph = {
    0:[1,2], 1:[0,3,4], 2:[0,5], 3:[1], 4:[1,5], 5:[2,4]
  };
  const labels = ["A","B","C","D","E","F"];
  const s=[];
  if(type==="bfs"){
    const q=[0], seen=new Set([0]);
    while(q.length){
      const v=q.shift();
      s.push({kind:"visit",node:v,action:`Visit node ${labels[v]}.`,explanation:`BFS removes ${labels[v]} from the queue and explores its neighbors.`});
      for(const nb of graph[v]){
        if(!seen.has(nb)){
          seen.add(nb); q.push(nb);
          s.push({kind:"queue",node:nb,action:`Queue node ${labels[nb]}.`,explanation:`Unvisited neighbor ${labels[nb]} is added to the BFS queue.`});
        }
      }
    }
  } else {
    const seen=new Set();
    function dfs(v){
      seen.add(v);
      s.push({kind:"visit",node:v,action:`Visit node ${labels[v]}.`,explanation:`DFS explores ${labels[v]} before going deeper.`});
      for(const nb of graph[v]) if(!seen.has(nb)) dfs(nb);
      s.push({kind:"backtrack",node:v,action:`Backtrack from ${labels[v]}.`,explanation:`No unvisited neighbor remains, so DFS backtracks.`});
    }
    dfs(0);
  }
  s.push({kind:"done",action:`${INFO[type].name} complete.`,explanation:"All reachable nodes have been processed."});
  return s;
}

function renderGraph(step={}) {
  visualizer.innerHTML="";
  const graph={0:[1,2],1:[0,3,4],2:[0,5],3:[1],4:[1,5],5:[2,4]};
  const labels=["A","B","C","D","E","F"];
  const positions=[[50,15],[25,43],[75,43],[12,78],[50,78],[88,78]];
  const svg=document.createElementNS("http://www.w3.org/2000/svg","http://www.w3.org/2000/svg");
  svg.setAttribute("viewBox","0 0 100 100");
  svg.style.width="100%"; svg.style.height="100%";
  const edges=new Set();
  Object.entries(graph).forEach(([a,neighbors])=>neighbors.forEach(b=>{
    const key=[Number(a),b].sort().join("-");
    if(edges.has(key))return; edges.add(key);
    const line=document.createElementNS("http://www.w3.org/2000/svg","line");
    line.setAttribute("x1",positions[a][0]);line.setAttribute("y1",positions[a][1]);
    line.setAttribute("x2",positions[b][0]);line.setAttribute("y2",positions[b][1]);
    line.setAttribute("stroke","#3b4359");line.setAttribute("stroke-width","0.8");
    svg.appendChild(line);
  }));
  const visited=step.visited || [];
  const queued=step.queued || [];
  positions.forEach((p,i)=>{
    const c=document.createElementNS("http://www.w3.org/2000/svg","circle");
    c.setAttribute("cx",p[0]);c.setAttribute("cy",p[1]);c.setAttribute("r","7");
    c.setAttribute("fill", visited.includes(i) ? "#39d98a" : queued.includes(i) ? "#7c5cff" : "#1b2233");
    c.setAttribute("stroke", step.node===i ? "#ffc857" : "#53607d");
    c.setAttribute("stroke-width",step.node===i ? "1.8" : "1");
    svg.appendChild(c);
    const text=document.createElementNS("http://www.w3.org/2000/svg","text");
    text.setAttribute("x",p[0]);text.setAttribute("y",p[1]+1.5);
    text.setAttribute("text-anchor","middle");text.setAttribute("fill","#fff");
    text.setAttribute("font-size","5");text.setAttribute("font-weight","800");
    text.textContent=labels[i]; svg.appendChild(text);
  });
  visualizer.appendChild(svg);
}

function applyStep(step) {
  if(step.values) data=[...step.values];
  if(["bfs","dfs"].includes(algorithm.value)) {
    renderGraph(step);
  } else {
    const h={};
    if(step.kind==="compare") h.compare=step.indices;
    if(step.kind==="swap") h.swap=step.indices;
    if(step.kind==="sorted") h.sorted=step.indices;
    if(step.kind==="found") h.found=step.indices;
    if(step.dim) h.dim=step.dim;
    renderBars(h);
  }
  actionEl.textContent=step.action || "";
  explanationEl.textContent=step.explanation || "";
  $("stepCount").textContent=String(stepIndex);
  if(step.kind==="compare") stats.comparisons++;
  if(step.kind==="swap") stats.swaps++;
  $("compareCount").textContent=String(stats.comparisons);
  $("swapCount").textContent=String(stats.swaps);
}

function tick() {
  if(paused || !running) return;
  if(stepIndex >= steps.length) {
    running=false;
    setStatus("Complete","done");
    $("startBtn").disabled=false; $("pauseBtn").disabled=true;
    return;
  }
  applyStep(steps[stepIndex]);
  stepIndex++;
  timer=setTimeout(tick, Number(speed.value));
}

function start() {
  clearTimeout(timer);
  if(!running){
    if(stepIndex >= steps.length) {
      data=[...original];
      steps=generateSteps();
      stepIndex=0;
      resetStats();
    }
    running=true; paused=false;
    $("startBtn").disabled=true; $("pauseBtn").disabled=false;
    setStatus("Running","running");
  }
  tick();
}

function pause() {
  if(!running) return;
  paused=!paused;
  if(paused){
    clearTimeout(timer);
    setStatus("Paused","paused");
    $("pauseBtn").textContent="▶ Resume";
  } else {
    setStatus("Running","running");
    $("pauseBtn").textContent="Ⅱ Pause";
    tick();
  }
}

function reset() {
  clearTimeout(timer);
  running=false; paused=false; stepIndex=0;
  data=[...original];
  resetStats();
  renderBars();
  renderGraph({});
  if(["bfs","dfs"].includes(algorithm.value)) renderGraph({});
  setStatus("Ready","idle");
  $("startBtn").disabled=false; $("pauseBtn").disabled=true; $("pauseBtn").textContent="Ⅱ Pause";
  actionEl.textContent="Press Start to begin.";
  explanationEl.textContent="Choose an algorithm and press Start. AlgoViz generates its own operation sequence and animates it in the browser.";
}

function randomize() {
  clearTimeout(timer);
  running=false; paused=false;
  data=randomArray(); original=[...data]; stepIndex=0; steps=[];
  resetStats(); renderBars(); if(["bfs","dfs"].includes(algorithm.value)) renderGraph({});
  setStatus("Ready","idle");
  $("startBtn").disabled=false; $("pauseBtn").disabled=true; $("pauseBtn").textContent="Ⅱ Pause";
  actionEl.textContent="New data generated.";
  explanationEl.textContent="Press Start to visualize the selected algorithm.";
}

function onAlgorithmChange() {
  clearTimeout(timer);
  running=false; paused=false;
  original=randomArray(); data=[...original]; steps=[];
  updateInfo(); resetStats();
  if(["binary"].includes(algorithm.value)) {
    data=[...data].sort((a,b)=>a-b); original=[...data];
  }
  if(["bfs","dfs"].includes(algorithm.value)) renderGraph({});
  else renderBars();
  setStatus("Ready","idle");
  $("startBtn").disabled=false; $("pauseBtn").disabled=true; $("pauseBtn").textContent="Ⅱ Pause";
}

speed.addEventListener("input",()=> $("speedText").textContent=`${speed.value} ms`);
algorithm.addEventListener("change", onAlgorithmChange);
$("startBtn").addEventListener("click",()=>{ if(!steps.length){ steps=generateSteps(); stepIndex=0; resetStats(); } start(); });
$("pauseBtn").addEventListener("click", pause);
$("resetBtn").addEventListener("click", reset);
$("randomBtn").addEventListener("click", randomize);

original=randomArray(); data=[...original]; updateInfo(); renderBars();

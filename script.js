// Global Variables
let array = [];
let arraySize = 15;
let animationSpeed = 50;
let isSorting = false;
let stepCount = 0;
let comparisonCount = 0;
let swapCount = 0;
let recursionDepth = 0;

// DOM Elements
const arrayContainer = document.getElementById('arrayContainer');
const generateBtn = document.getElementById('generateBtn');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const customArrayInput = document.getElementById('customArray');
const customBtn = document.getElementById('customBtn');
const stepCountDisplay = document.getElementById('stepCount');
const compCountDisplay = document.getElementById('compCount');
const swapCountDisplay = document.getElementById('swapCount');
const recursionTree = document.getElementById('recursionTree');

// Event Listeners
generateBtn.addEventListener('click', generateRandomArray);
startBtn.addEventListener('click', startQuickSort);
resetBtn.addEventListener('click', resetArray);
speedSlider.addEventListener('input', updateSpeed);
customBtn.addEventListener('click', useCustomArray);

// Initialize
generateRandomArray();

// Generate Random Array
function generateRandomArray() {
    if (isSorting) return;
    
    array = [];
    for (let i = 0; i < arraySize; i++) {
        array.push(Math.floor(Math.random() * 90) + 10);
    }
    
    resetCounters();
    renderArray();
    recursionTree.innerHTML = '<p style="color: #95a5a6;">Recursion tree will appear here during sorting...</p>';
}

// Use Custom Array
function useCustomArray() {
    if (isSorting) return;
    
    const input = customArrayInput.value.trim();
    if (!input) {
        alert('Please enter a valid array!');
        return;
    }
    
    const customArray = input.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num));
    
    if (customArray.length === 0) {
        alert('Please enter valid numbers separated by commas!');
        return;
    }
    
    array = customArray;
    arraySize = array.length;
    resetCounters();
    renderArray();
    recursionTree.innerHTML = '<p style="color: #95a5a6;">Recursion tree will appear here during sorting...</p>';
}

// Reset Array
function resetArray() {
    if (isSorting) return;
    resetCounters();
    renderArray();
    recursionTree.innerHTML = '<p style="color: #95a5a6;">Recursion tree will appear here during sorting...</p>';
}

// Update Speed
function updateSpeed() {
    animationSpeed = parseInt(speedSlider.value);
    speedValue.textContent = animationSpeed;
}

// Reset Counters
function resetCounters() {
    stepCount = 0;
    comparisonCount = 0;
    swapCount = 0;
    recursionDepth = 0;
    updateCounters();
}

// Update Counters Display
function updateCounters() {
    stepCountDisplay.textContent = stepCount;
    compCountDisplay.textContent = comparisonCount;
    swapCountDisplay.textContent = swapCount;
}

// Render Array as Bars
function renderArray(colorArray = []) {
    arrayContainer.innerHTML = '';
    
    const maxValue = Math.max(...array);
    
    array.forEach((value, index) => {
        const bar = document.createElement('div');
        bar.classList.add('array-bar');
        bar.style.height = `${(value / maxValue) * 300}px`;
        bar.textContent = value;
        
        // Apply color based on state
        if (colorArray[index]) {
            bar.classList.add(colorArray[index]);
        } else {
            bar.classList.add('unsorted');
        }
        
        arrayContainer.appendChild(bar);
    });
}

// Sleep Function for Animation
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Calculate Delay based on Speed
function getDelay() {
    return 1000 - (animationSpeed * 9);
}

// Add Recursion Call to Tree
function addRecursionCall(low, high, depth) {
    const indent = '  '.repeat(depth);
    const callText = `${indent}quickSort(${low}, ${high}) → [${array.slice(low, high + 1).join(', ')}]`;
    
    const callElement = document.createElement('div');
    callElement.classList.add('recursion-call');
    callElement.textContent = callText;
    callElement.style.marginLeft = `${depth * 20}px`;
    
    recursionTree.appendChild(callElement);
}

// Start Quick Sort
async function startQuickSort() {
    if (isSorting) return;
    
    isSorting = true;
    generateBtn.disabled = true;
    startBtn.disabled = true;
    customBtn.disabled = true;
    
    resetCounters();
    recursionTree.innerHTML = '<h4 style="color: #667eea; margin-bottom: 10px;">Recursion Call Stack:</h4>';
    
    await quickSort(0, array.length - 1, 0);
    
    // Mark all as sorted
    const colorArray = new Array(array.length).fill('sorted');
    renderArray(colorArray);
    
    isSorting = false;
    generateBtn.disabled = false;
    startBtn.disabled = false;
    customBtn.disabled = false;
}

// Quick Sort Algorithm
async function quickSort(low, high, depth) {
    if (low < high) {
        addRecursionCall(low, high, depth);
        
        // Partition the array
        const pivotIndex = await partition(low, high);
        
        // Recursively sort left and right partitions
        await quickSort(low, pivotIndex - 1, depth + 1);
        await quickSort(pivotIndex + 1, high, depth + 1);
    }
}

// Partition Function
async function partition(low, high) {
    // Choose the last element as pivot
    const pivot = array[high];
    let i = low - 1;
    
    // Highlight pivot
    const colorArray = new Array(array.length).fill('unsorted');
    colorArray[high] = 'pivot';
    renderArray(colorArray);
    await sleep(getDelay());
    
    stepCount++;
    updateCounters();
    
    // Partition process
    for (let j = low; j < high; j++) {
        comparisonCount++;
        updateCounters();
        
        // Highlight comparing elements
        colorArray[j] = 'comparing';
        colorArray[high] = 'pivot';
        renderArray(colorArray);
        await sleep(getDelay());
        
        if (array[j] < pivot) {
            i++;
            
            if (i !== j) {
                // Highlight swap
                colorArray[i] = 'swapping';
                colorArray[j] = 'swapping';
                colorArray[high] = 'pivot';
                renderArray(colorArray);
                await sleep(getDelay());
                
                // Swap elements
                [array[i], array[j]] = [array[j], array[i]];
                swapCount++;
                stepCount++;
                updateCounters();
                
                renderArray(colorArray);
                await sleep(getDelay());
            }
        }
        
        colorArray[j] = 'unsorted';
    }
    
    // Place pivot in correct position
    if (i + 1 !== high) {
        colorArray[i + 1] = 'swapping';
        colorArray[high] = 'swapping';
        renderArray(colorArray);
        await sleep(getDelay());
        
        [array[i + 1], array[high]] = [array[high], array[i + 1]];
        swapCount++;
        stepCount++;
        updateCounters();
    }
    
    // Mark pivot as sorted
    colorArray[i + 1] = 'sorted';
    renderArray(colorArray);
    await sleep(getDelay());
    
    return i + 1;
}

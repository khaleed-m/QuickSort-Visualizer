# 🔀 Divide and Conquer Algorithm Visualizer – Quick Sort

## 📋 Project Description

This project is an **interactive web-based visualization tool** for the **Quick Sort algorithm** using the **Divide and Conquer paradigm**. It provides step-by-step animation, recursion visualization, and comprehensive time complexity analysis to help students understand how Quick Sort works internally.

The application is built using **HTML, CSS, and JavaScript** with a clean, modern, and responsive user interface.

---

## ✨ Features

### 🎨 Visualization
- **Vertical bar representation** of array elements
- **Color-coded animation** showing different states:
  - 🔵 **Blue** → Unsorted elements
  - 🔴 **Red** → Pivot element
  - 🟡 **Yellow** → Elements being compared
  - 🟣 **Purple** → Swap operation
  - 🟢 **Green** → Sorted elements
- **Smooth animations** with adjustable speed

### 🎮 Interactive Controls
- **Generate Random Array** button
- **Start Quick Sort** button to begin visualization
- **Reset Array** button
- **Speed Control Slider** (1-100)
- **Custom Array Input** for testing specific cases
- **Real-time counters** for steps, comparisons, and swaps

### 🌳 Recursion Visualization
- **Live recursion call stack** display
- Shows the **divide and conquer tree structure**
- Tracks recursive calls with indentation

### 📚 Educational Content
- **Divide, Conquer, Combine** explanation
- **Time complexity analysis** with recurrence relations
- **Best, Average, and Worst case** scenarios explained

---

## 🧠 Algorithm Explanation

### Divide and Conquer Strategy

#### 🔹 DIVIDE
1. Select a **pivot element** (typically the last element)
2. **Partition** the array:
   - Elements **smaller** than pivot → left side
   - Elements **greater** than pivot → right side
3. Pivot is now in its **correct sorted position**

#### ⚔️ CONQUER
1. **Recursively apply Quick Sort** to:
   - Left partition (elements < pivot)
   - Right partition (elements > pivot)
2. **Base case**: Array of size 0 or 1 is already sorted

#### 🔗 COMBINE
- **No explicit combine step required**
- Since pivot is correctly placed and partitions are sorted recursively, the array becomes sorted automatically

---

## ⏱️ Time Complexity Analysis

### Recurrence Relation
```
T(n) = T(k) + T(n-k-1) + O(n)
```
Where:
- **k** = number of elements smaller than pivot
- **O(n)** = time for partitioning

### Complexity Cases

| Case | Time Complexity | Explanation |
|------|----------------|-------------|
| **Best Case** | **O(n log n)** | Pivot divides array into two equal halves |
| **Average Case** | **O(n log n)** | Pivot divides array reasonably well on average |
| **Worst Case** | **O(n²)** | Pivot is always smallest or largest (sorted/reverse sorted arrays) |

### Why These Complexities?

- **Best/Average Case**: Recursion tree has height **log n**, each level does **O(n)** work → **O(n log n)**
- **Worst Case**: Recursion tree becomes **skewed** with height **n** → **O(n²)**

---

## 🚀 How to Run

### Method 1: Direct Opening
1. Download all project files
2. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)

### Method 2: Local Server (Optional)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server
```
Then open `http://localhost:8000` in your browser.

---

## 📂 Project Structure

```
QuickSortVisualizer/
│
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── script.js           # Quick Sort logic and visualization
└── README.md           # Project documentation
```

---

## 🎯 How to Use

1. **Generate Array**: Click "Generate Random Array" to create a new random array
2. **Custom Input**: Enter comma-separated numbers (e.g., `8,3,5,2,9,1`) and click "Use Custom"
3. **Adjust Speed**: Use the speed slider to control animation speed
4. **Start Sorting**: Click "Start Quick Sort" to begin visualization
5. **Watch**: Observe the color-coded animation and recursion tree
6. **Reset**: Click "Reset" to restore the array to its original state

---

## 🎨 Color Legend

| Color | Meaning |
|-------|---------|
| 🔵 Blue | Unsorted elements |
| 🔴 Red | Pivot element |
| 🟡 Yellow | Elements being compared |
| 🟣 Purple | Swap operation in progress |
| 🟢 Green | Sorted elements |

---

## 🧪 Example Walkthrough

### Initial Array
```
[8, 3, 5, 2, 9, 1]
```

### Step 1: Choose Pivot
```
Pivot = 1 (last element)
[8, 3, 5, 2, 9 | 1]
```

### Step 2: Partition
```
Move elements smaller than 1 to left (none)
Move elements greater than 1 to right (all)
Result: [1 | 8, 3, 5, 2, 9]
```

### Step 3: Recursive Sorting
```
quickSort(left)  → []
quickSort(right) → [8, 3, 5, 2, 9]
```

### Final Sorted Array
```
[1, 2, 3, 5, 8, 9]
```

---

## 🛠️ Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling and animations
- **JavaScript (ES6+)** - Logic and interactivity
- **Async/Await** - Animation timing

---

## 📖 Learning Outcomes

After using this visualizer, students will understand:

1. ✅ How **Divide and Conquer** works in Quick Sort
2. ✅ The **partitioning process** and pivot selection
3. ✅ **Recursive nature** of the algorithm
4. ✅ **Time complexity** in different scenarios
5. ✅ Why Quick Sort is **efficient on average** but can degrade to O(n²)

---

## 🎓 Educational Use

This project is designed for:
- **Computer Science students** learning algorithms
- **DAA (Design and Analysis of Algorithms)** coursework
- **Interview preparation** for sorting algorithms
- **Teaching demonstrations** in classrooms

---

## 🌟 Key Highlights

- ✨ **Step-by-step visualization** with color coding
- 🌳 **Recursion tree visualization**
- 📊 **Real-time statistics** (steps, comparisons, swaps)
- 🎨 **Modern, responsive UI**
- ⚡ **Adjustable animation speed**
- 🎯 **Custom array input** for testing edge cases
- 📚 **Comprehensive algorithm explanation**
- 🧮 **Detailed complexity analysis**

---

## 🤝 Contributing

Feel free to enhance this project by adding:
- Different pivot selection strategies (first, middle, random)
- Comparison with other sorting algorithms
- More detailed step explanations
- Sound effects for operations

---

## 📝 License

This project is created for educational purposes as part of a DAA (Design and Analysis of Algorithms) assignment.

---

## 👨‍💻 Author

Created for **DAA Project** - Quick Sort Visualization using Divide and Conquer

---

## 📞 Support

For questions or issues, please refer to the algorithm explanation section or consult your course materials on Divide and Conquer algorithms.

---

## 🎉 Acknowledgments

This project demonstrates the power of **Divide and Conquer** strategy and helps visualize one of the most important sorting algorithms in computer science.

**Happy Learning! 🚀**

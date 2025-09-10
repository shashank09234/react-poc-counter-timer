# React POC – Class Components

## 📌 Project Overview
This project demonstrates a React application built using **class components**.

### Features:
- ✅ Counter & Timer (with pause/resume functionality)  
- ✅ Posts Module (API fetch, search, pagination, refresh)  
- ✅ Users Module (API fetch, search, modal for details)  
- ✅ Theme Context (light/dark mode toggle)  

---

## ⚙️ Implementation Details

- **State Management:** `this.state` & `this.setState()`  
- **Lifecycle Methods:**  
  - `componentDidMount` → fetch data, start timer, focus input  
  - `componentDidUpdate` → handle updates when required  
  - `componentWillUnmount` → cleanup timer  
- **Context Consumption:**  
  - `ThemeContext.Consumer` or  
  - `static contextType` for direct access  

---

## 🔄 Lifecycle vs Hooks

| Lifecycle Method      | Functional Hook Equivalent                |
|------------------------|-------------------------------------------|
| `componentDidMount`   | `useEffect(() => {...}, [])`              |
| `componentDidUpdate`  | `useEffect(() => {...}, [deps])`          |
| `componentWillUnmount`| Cleanup function inside `useEffect`       |

---

## 🔍 Observations

- More **boilerplate code** compared to functional components.  
- Lifecycle methods are **explicit** and clearly separated.  
- Context consumption requires **`Consumer`** or **`contextType`**.  
- Optimizations (like `useMemo`) require **manual techniques** or `PureComponent`.  
- Familiar structure for developers coming from **OOP background**.  

---

## 🚧 Challenges Faced

1. **Timer cleanup** → handled in `componentWillUnmount`.  
2. **API error/loading handling** → managed with state variables.  
3. **Context access** → used `Consumer` and `contextType`.  

---

## ▶️ How to Run

```bash
# Install dependencies
npm install

# Start development server
npm start

#Folder Structure
src/
├── AppClass.js
├── Context/ThemeProvider.js
├── Timer/CounterTimerClass.js
├── Post/PostClass.js
├── Users/UsersClass.js

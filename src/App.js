import logo from './logo.svg';
import './App.css';
import '../src/contextApiTheme/Theme.css'
import {Crud} from './testfiles/Crud'
import Stopwatch from './stopwatch/Stopwatch'
// import Counter from './counter/Counter'
import Pagination from './pagination/Pagination'
// import Navbar from './css_test/Grid'
import Ref from './practise/Ref'
import SearchBar from './debouneredux/components/SearchBar'
import ProductGrid from './debouneredux/components/ProductGrid'
import ProductCard from './debouneredux/components/ProductCard'
import Navbar from './debouneredux/components/Navbar'
import Filters from './debouneredux/components/Filters'
import {useContext} from 'react'
// import {ThemeContext} from '../src/contextApiTheme/ThemeContext'
// import Counter from '../src/testcounter/Counter.js'
import FetchApi from '../src/basciApireact/FetchApi.js'
import PropsChild from '../src/tasks/PropsChild.js'
import UseMemo from './tasks/UseMemo.js';
import ParentComponent from './tasks/UseCallback.js';
import Counter from './counterRedux/Counter.js';
import UseMemo1 from './tasks/UseMemo1.js';
import DebounceXApi from '../src/DebounceWithApi/DebounceXApi.js'
import PaginationAPI from '../src/test_pagination/Main.js'
import Todo from '../src/test_todo/Todo.js'
function App() {

  // const { theme, toggleTheme } = useContext(ThemeContext);
  // console.log(theme,"themeon")

  return (

    <div>
      {/* <div className = {`app ${theme}`}>
        <h1>{theme==="light"?"Light Mode":"Dark Mode"}</h1>
        <p>Theme switching using ContextAPI</p>
        <button onClick={toggleTheme}>Switch to {theme==="light"?"Dark":"Light"} mode</button>
      </div> */}
      {/* <Counter /> */}

      {/* <Crud /> */}
      {/* <Counter /> */}
      {/* <Stopwatch /> */}
      {/* <Pagination /> */}
      {/* <Navbar /> */}
      {/* <Navbar />
      <ProductGrid />
      <Filters /> */}
      {/* <FetchApi /> */}
      {/* <PropsChild /> */}
      {/* <UseMemo />
       */}
       {/* <ParentComponent /> */}
       {/* <Counter /> */}
       {/* <UseMemo1 /> */}
       {/* <DebounceXApi /> */}
       {/* <PaginationAPI /> */}
       <Todo />
    </div>

  );
}

export default App;

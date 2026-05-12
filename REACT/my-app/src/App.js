import logo from './logo.svg';
import './App.css';
import MyFirstComponent from './components/MyFirstComponent';
import TaskComponent from './components/TaskComponent';
import MySecondComponent from './components/MySecondComponent';
import MyThirdComponent from './components/MyThirdComponent';
import MyFourthComponent from './components/MyFourthComponent';
import MyFifthComponent from './components/MyFifthComponent';
// import router components
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header">
        <h1>this is my main component</h1>
      </header>
      {/* MOUNT THE COMPONENT INSIDE APP.JS */}
      {/* create a navigation to the routes */}
      <nav>
        <Link  to='/first' className='mylinks'>Component 1</Link>
        <Link to='/second' className='mylinks'>Component 2</Link>
        <Link to='/third' className='mylinks'>Component 3</Link>
        <Link to='/fourth' className='mylinks'>Component 4</Link>
        <Link to='/fifth' className='mylinks'>Component 5</Link>
      </nav>











      <Routes>
      <Route path='/first' Component={MyFirstComponent}/>
      <Route path='/second' Component={MySecondComponent}/>
      <Route path='/third' Component={MyThirdComponent}/>
      <Route path='/fourth' Component={MyFourthComponent}/>
      <Route path='/fifth' element={<MyFifthComponent/>} />
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;

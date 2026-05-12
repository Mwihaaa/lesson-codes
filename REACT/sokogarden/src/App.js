import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import SignIn from './components/SignIn';
import SignUp from './components/signUp';
import AddProducts from './components/AddProduct';
import GetProducts from './components/GetProduct';
import MpesaPayment from './components/MpesaPayment';
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import NavBar from './components/navbar';
function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header bg-dark">
       <h1 className='display-3 text-center p-2 text-light fw-bold'>SOKOGARDEN BUY AND SELL ONLINE</h1>

      </header>
      <NavBar/>
      {/* our routes */}
      <Routes>
        <Route path='signin' element={<SignIn/>}/>
        <Route path='signup' element={<SignUp/>}/>
        <Route path='addproducts' element={<AddProducts/>}/>
        {/* this is the default component(homepage) */}
        <Route path='/' element={<GetProducts/>}/>
        <Route path='/mpesapayment' element={<MpesaPayment/>}/>
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;

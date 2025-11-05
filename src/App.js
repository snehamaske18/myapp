import logo from './logo.svg';
import './App.css';
import Home from './Components/Home';
import NavBar from './Components/NavBar';
import { Routes, Route } from 'react-router-dom';
import About from './Components/About';

function App() {
  return (
    <div className="App">
     
    

<Routes>
  <Route path='/' element={<NavBar/>}>
   <Route index element={<Home/>}/> 
     <Route path="about" element={<About/>}></Route>
  </Route>
 

 
</Routes>





    </div>
  );
}

export default App;

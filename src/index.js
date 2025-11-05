import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import Counter from './Counter/Counter';





// let root2=document.getElementById("root2");

// setInterval(()=>{
//   root2.innerHTML=`<div>
// <h1>Hello</h1>
// <p>Welcome To React JS</p>
// <input/>
// <h1>${new Date().toLocaleTimeString()}</h1>
// </div>`
// },1000)

// function Hello(){

//   return (
//     <div>
//       <h1>Hello</h1>
//       <p>welcome to react</p>
//       <input/>
//       <h1>{new Date().toLocaleTimeString()}</h1>

//     </div>
//   )
// }

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<Counter/>
);


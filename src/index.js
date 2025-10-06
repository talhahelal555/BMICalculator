import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import axios from 'axios'; 
//import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import { BrowserRouter, useLocation} from 'react-router-dom';
//import App from './App';
import reportWebVitals from './reportWebVitals';
// import Hello from './Hello';
// import Greeting from './Greeting';
// import ItemList from './Items';
// import UserTable from './UserTable';
// import Counter from './Counter';
// import Calculate from './Calculate';
// //import Timer from './Timer';
// import TimerComponent from './TimerCompoent';
// import Root from './Routes/Root';
// import Home from './Routes/Home';
// import About from './Routes/About';
// import Contact from './Routes/Contact';
// import NoPage from './Routes/NoPage';
// import LocationDisplay from './Routes/LocationDisplay';
// import Navi from './Routes/Navi';
// import Post from './Post';
import ControlledForm from './ControlledForm';
import UncontrolledForm from './UncontrolledForm';
import RegistrationForm from './RegistrationForm';
import Register from './Register';
import Parent from './Parent';
import ParentComponet from './ParentComponent';
import TestError from './TestError';
import TryCatch from './TryCatch';
import ExpensiveComponent from './ExpensiveComponent';
import BMICalculator from './Bmicalculator';
// const router=createBrowserRouter([
//   {
//     path:"/",
//     element:<Root />,
//     children:[
//         {index:true,element:<Home />},
//         {path:"about",element:<About />},
//         {path:"contact",element:<Contact/>},
//         {path:"*",element:<NoPage />},
//     ],
//   },
// ]);
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <RouterProvider router={router}/>
//);
//     <Hello />
//     <Greeting name="Talha"/>
//     <ItemList/>
//     <UserTable/>
//     <Counter/>
//     <Calculate/>
//     <TimerComponent/>
 const root = ReactDOM.createRoot(document.getElementById('root'));
 root.render(
 <React.StrictMode>
  <BMICalculator />
  <RegistrationForm />
  {/* <ControlledForm/>
  <UncontrolledForm />

  <Register/>
  <Parent />
  <ParentComponet />
  <TestError />
  {/* <TryCatch /> */}
  {/* <BrowserRouter>
  <LocationDisplay/>
  <Navi/>
   <Post/>
  </BrowserRouter>
  */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitalsnpm t
reportWebVitals();

import React from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import Expense from "./pages/Dashboard/Expense";
import Home from "./pages/Dashboard/Home";
import Income from "./pages/Dashboard/Income";

const App = ()  =>{
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/'  element ={ <Root />}  />
          <Route path='/login'  exact element ={ <Login />}  />
          <Route path='/signUp'  exact element ={ <SignUp />}  />
          <Route path='/dashboard'  exact element ={ <Home />}  />
          <Route path='/income'  exact element ={ <Income />}  />
          <Route path='/expense'  exact element ={ <Expense />}  />
        </Routes>  
      </Router>
    </div>
  )
}

export default App


const Root = () => {
  //Check if token exists in LocalStorage
  const isAunthicated = !!localStorage.getItem("token");

  //Redirect to dashboard if authenticated , otherwise to login
  return isAunthicated ? (
    <Navigate to="/dashboard" />
  ) : (
    <Navigate to ="/login" />
  );
};

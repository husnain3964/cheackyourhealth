// import React from "react";
// import Navber from "./pages/navber/navber.jsx";
// import Footer from "./pages/footer/footer.jsx";
// import Contact from "./pages/contact/contact.jsx";
// import Login from "./pages/login/login.jsx";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// function App() {
//   return (
//     <div>
//       <Router>
//       <Navber />
//       <Routes>
//       {/* <Contact/> */}
//       <Route  path="/contact"  element={<Contact/>} />
//      <Route path="/login"   element={<Login/>}  />
//      </Routes>
//      </Router>
//     </div>
//   );
// }

// export default App;



import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login/login";
import Dashboard from "./pages/dashboard/dasboard.jsx";



const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login setIsAuthenticated={setIsAuthenticated} />}
        />
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
        <Route
          path="/dashboard"
          element={isAuthenticated ? <Dashboard setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
};

export default App;

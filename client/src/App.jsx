import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Request from "./pages/Request";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="navbar">
        <h2>🩸 Blood Donation System</h2>

        <div>
          <Link to="/home">Home</Link>
          <Link to="/search">Search</Link>
          <Link to="/request">Request</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Login />} />
<Route path="/home" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/request" element={<Request />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import UserEdit from "./pages/UserEdit";
import "./styles.css";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<UserEdit />} />
          <Route path="/edit/:id" element={<UserEdit />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

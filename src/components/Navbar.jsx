import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>User Management App</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/create">Create User</Link>
      </div>
    </nav>
  );
};

export default Navbar;

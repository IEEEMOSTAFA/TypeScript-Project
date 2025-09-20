import { Outlet, Link } from "react-router-dom";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="bg-gray-800 text-white p-4 flex gap-4">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/about" className="hover:text-blue-400">About</Link>
      </nav>

      {/* Nested Route Rendering */}
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default App;

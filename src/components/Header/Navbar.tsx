import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      className="flex gap-8 justify-between items-center p-3 pl-5 pr-5
    rounded-4xl bg-[#212A2B] shadow-lg"
    >
      <Link to="/" className="text-white hover-pointer">
        Home
      </Link>
      <Link to="/dashboard" className="text-white hover-pointer">
        Roadmap
      </Link>
      <Link to="/social" className="text-white hover-pointer">
        Community
      </Link>
      <Link to="#" className="text-white hover-pointer">
        About
      </Link>
    </div>
  );
}

export default Navbar;

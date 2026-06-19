import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="w-full px-16 pt-8 flex justify-between items-center absolute top-0 left-0 z-20">
      
      <h1
  className="text-xl md:text-2xl font-semibold text-[#9FA1FF]"
  style={{ fontFamily: "Poppins, sans-serif" }}
>
  FocusFlow
</h1>
<div className="flex gap-8 text-white text-lg">
  <Link
    to="/login"
    className="hover:underline underline-offset-4 transition-all"
  >
    Login
  </Link>

  <Link
    to="/register"
    className="hover:underline underline-offset-4 transition-all"
  >
    Register
  </Link>
</div>

    </nav>
  );
}

export default Navbar;
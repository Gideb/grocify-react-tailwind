import logo from "../assets/images/logo.png";
import cart from "../assets/images/cart.png";

const Navbar = () => {
  return (
    <div>
      <nav className="flex items-center relative">
        <img src={logo} alt="" />
        <ul className="flex-1 text-center ">
          <li className="list-none inline-block mx-3 px-5">
            <a href="" className="no-underline text-white px-2">
              Home
            </a>
          </li>
          <li className="list-none inline-block mx-3 px-5">
            <a href="" className="no-underline text-white px-2">
              About
            </a>
          </li>
          <li className="list-none inline-block mx-3 px-5">
            <a href="" className="no-underline text-white px-2">
              Features
            </a>
          </li>
          <li className="list-none inline-block mx-3 px-5">
            <a href="" className="no-underline text-white px-2">
              Contact
            </a>
          </li>
        </ul>
        <img src={cart} alt="" className="w-15" />
      </nav>
    </div>
  );
};

export default Navbar;

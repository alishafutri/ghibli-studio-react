import { Navbar, NavbarBrand, NavbarCollapse } from "flowbite-react";
import { Link } from "react-router-dom";
import ghibliStudio from "../assets/studio ghibli.png";

export default function NavbarComp() {
  return (
    <Navbar fluid className="w-full bg-transparent shadow-md px-5 md:px-10">
      <NavbarBrand href="/">
        <img src={ghibliStudio} className="mr-3 h-8 sm:h-10" alt="Ghibli Studio Logo" />
        <span className="self-center whitespace-nowrap text-black font-bold text-lg">Ghibli Studio</span>
      </NavbarBrand>
      <NavbarCollapse className="mr-6">
        <div className="flex md:order-2">
          <Link to="/"> Home </Link>
        </div>
        <div className="flex md:order-2">
          <Link to="/explore"> Explore </Link>
        </div>
      </NavbarCollapse>
    </Navbar>
  );
}

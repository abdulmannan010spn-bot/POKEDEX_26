import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import SearchBar from "./SearchBar";
import { Menu } from "lucide-react";

const Navbar = (props) => {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col items-center">
      <div className="bg-white h-18 lg:w-[90%] xl:w-[90%] md:w-[90%] w-[95%] flex mt-6 rounded-full items-center justify-between  border-2 border-gray-500">
        <div className="flex items-center">

          <img
            className="lg:h-15 h-10 object-contain ml-6 cursor-pointer"
            src={props.pokeball}
            alt="pokeball"
            onClick={() => navigate("/")}
          />
          <img
            className="lg:h-11 h-8 object-contain mb-2 cursor-pointer"
            src={logo}
            alt="logo"
            onClick={() => navigate("/")}
          />
        </div>
        <div className="font-medium text-lg  text-black lg:flex xl:flex md:flex text-center lg:gap-25 gap-8 mr-13 hidden">
          <a href="#Home">Home</a>
          <a href="#Pokedex">Pokédex</a>
          <a href="#Cards">Cards</a>
          <a href="#About">About</a>
          <a href="#ContactUs">Contact Us</a>
        </div>
         <Menu className="md:hidden lg:hidden mr-8" color="black" />
        
      </div>
      <SearchBar />
    </div>
  );
};

export default Navbar;

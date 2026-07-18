import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import SearchBar from "./SearchBar";

const Navbar = (props) => {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col items-center">
      <div className="bg-white h-18 w-[90%] flex mt-6 rounded-full items-center justify-between  border-2 border-gray-500">
        <div className="flex items-center">

          <img
            className="h-15 object-contain ml-6 cursor-pointer"
            src={props.pokeball}
            alt="pokeball"
            onClick={() => navigate("/")}
          />
          <img
            className="h-11 object-contain mb-2 cursor-pointer"
            src={logo}
            alt="logo"
            onClick={() => navigate("/")}
          />
        </div>
        <div className="font-medium text-lg text-black flex text-center gap-25 mr-13 ">
          <a href="#Home">Home</a>
          <a href="#Pokedex">Pokédex</a>
          <a href="#Cards">Cards</a>
          <a href="#About">About</a>
          <a href="#ContactUs">Contact Us</a>
        </div>
      </div>
      <SearchBar />
    </div>
  );
};

export default Navbar;

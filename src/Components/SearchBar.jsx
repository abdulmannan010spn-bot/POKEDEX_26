import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="w-full flex justify-center px-4">
      <div
        className="
          bg-white w-full max-w-xl mt-6 rounded-full
          flex items-center gap-2 sm:gap-3
          px-3 py-2 sm:px-5 sm:py-2.5
          border-2 border-gray-500
        "
      >
        <select
          id="custom-select"
          className="
            font-medium outline-none rounded-xl
            px-2 py-1.5 sm:px-4
            text-sm sm:text-base
            text-gray-700 cursor-pointer
            transition-colors duration-200 focus:bg-white
            max-w-26 sm:max-w-none
            shrink-0
          "
        >
          <option value="all">All</option>
          <option value="normal">Normal</option>
          <option value="fire">Fire</option>
          <option value="water">Water</option>
          <option value="grass">Grass</option>
          <option value="electric">Electric</option>
          <option value="ice">Ice</option>
          <option value="fighting">Fighting</option>
          <option value="poison">Poison</option>
          <option value="ground">Ground</option>
          <option value="flying">Flying</option>
          <option value="psychic">Psychic</option>
          <option value="bug">Bug</option>
          <option value="rock">Rock</option>
          <option value="ghost">Ghost</option>
          <option value="dragon">Dragon</option>
          <option value="dark">Dark</option>
          <option value="steel">Steel</option>
          <option value="fairy">Fairy</option>
        </select>

        <div className="w-px self-stretch bg-gray-300 shrink-0" />

        <input
          className="
            font-medium outline-none focus:outline-none
            text-gray-700 text-sm sm:text-base
            flex-1 min-w-0 py-1.5
          "
          type="text"
          placeholder="Your Pokemon?"
        />

        <button
          className="hover:scale-105 transition-transform duration-200 shrink-0"
          aria-label="Search"
        >
          <Search size={20} color="black" />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
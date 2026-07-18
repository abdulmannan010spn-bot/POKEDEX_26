
import {Search} from 'lucide-react'
const SearchBar = () => {
  return (
    <div>

            <div className="bg-white h-12 w-xl mt-6 rounded-4xl flex justify-between items-center p-8 border-2 border-gray-500">
        <select
          id="custom-select"
          className="font-medium outline-none rounded-xl px-4 py-1.5 text-gray-700 cursor-pointer transition-colors duration-200 focus:bg-white"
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

        <input
          className="font-medium p-2 outline-none focus:outline-none text-gray-700"
          type="text"
          placeholder="Your Pokemon ?"
        />

        <button className="hover:scale-105 transition-transform duration-200">
          <Search size={20} color='black' />
        </button>
      </div>
    </div>
  )
}
export default SearchBar

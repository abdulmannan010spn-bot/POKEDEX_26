import { useNavigate } from "react-router-dom";

const Cards = ({ pokemon, TypeIcon, iconColor, typeColors }) => {
       const navigate = useNavigate();

       
  return (
    <div>
                <div onClick={() => navigate(`/details/${pokemon.id}`)}
                
          key={pokemon.id}
          className="bg-white h-86 w-66 rounded-3xl mt-6 p-4 shadow-lg hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden cursor-pointer"
        >

          
          
          <img loading="lazy"
            className="bg-cover"
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
            alt={pokemon.name}
            
          />     

          <p className="text-xs text-gray-400">#0{pokemon.id}</p>

          <h3 className="text-lg text-black font-bold uppercase">
            {pokemon.name}
          </h3>
          <div className="mt-1 flex gap-2 ">
            {pokemon.types.map((obj) => (
              <span
                key={obj.type.name}
                className={`${typeColors[obj.type.name]} px-3 py-0.5 rounded-3xl font-medium uppercase`}
              >
                {obj.type.name}
              </span>
            ))}

            <div className="mb-5 flex gap-2">
              <TypeIcon
                size={22}
                className={`absolute bottom-6 right-6 ${iconColor} pointer-events-none opacity-80`}
              />
            </div>
          </div>
        </div>
    </div>
    
  )
}
export default Cards
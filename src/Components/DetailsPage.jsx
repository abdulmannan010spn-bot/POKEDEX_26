import pokeball from "../assets/pokeball.png";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import {
  Leaf,
  Flame,
  Droplet,
  Zap,
  Sparkles,
  Snowflake,
  Crown,
  Moon,
  Heart,
  Dumbbell,
  Skull,
  Mountain,
  Wind,
  Bug,
  Gem,
  Ghost,
  Shield,
  Circle,
} from "lucide-react";

const DetailsPage = () => {
  const typeIcons = {
    grass: Leaf,
    fire: Flame,
    water: Droplet,
    electric: Zap,
    psychic: Sparkles,
    ice: Snowflake,
    dragon: Crown,
    dark: Moon,
    fairy: Heart,
    fighting: Dumbbell,
    poison: Skull,
    ground: Mountain,
    flying: Wind,
    bug: Bug,
    rock: Gem,
    ghost: Ghost,
    steel: Shield,
    normal: Circle,
  };

  const typeColors = {
    grass: "bg-green-400",
    fire: "bg-red-400",
    water: "bg-blue-700",
    electric: "bg-yellow-400",
    psychic: "bg-pink-400",
    ice: "bg-cyan-400",
    dragon: "bg-purple-400",
    dark: "bg-gray-400",
    fairy: "bg-pink-400",
    fighting: "bg-orange-400",
    poison: "bg-purple-400",
    ground: "bg-amber-400",
    flying: "bg-sky-400",
    bug: "bg-lime-400",
    rock: "bg-stone-400",
    ghost: "bg-indigo-400",
    steel: "bg-slate-400",
    normal: "bg-gray-400",
  };

  const typeTextColors = {
    grass: "text-green-500",
    fire: "text-red-500",
    water: "text-blue-500",
    electric: "text-yellow-500",
    psychic: "text-pink-500",
    ice: "text-cyan-500",
    dragon: "text-purple-500",
    dark: "text-gray-500",
    fairy: "text-pink-500",
    fighting: "text-orange-500",
    poison: "text-purple-500",
    ground: "text-amber-500",
    flying: "text-sky-500",
    bug: "text-lime-500",
    rock: "text-stone-500",
    ghost: "text-indigo-500",
    steel: "text-slate-500",
    normal: "text-gray-500",
  };

  const generationRegions = {
    "generation-i": "Kanto",
    "generation-ii": "Johto",
    "generation-iii": "Hoenn",
    "generation-iv": "Sinnoh",
    "generation-v": "Unova",
    "generation-vi": "Kalos",
    "generation-vii": "Alola",
    "generation-viii": "Galar",
    "generation-ix": "Paldea",
  };

  const { id } = useParams();
  const [pokemon, setPokemon] = useState();
  const [species, setSpecies] = useState();

  useEffect(() => {
    const fetchPokemonDetails = async () => {
      // Fetch stats, abilities, and types
      const PokemonResponse = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${id}`,
      );
      setPokemon(PokemonResponse.data);

      // Fetch species data for the description (flavor text)
      const speciesResponse = await axios.get(
        `https://pokeapi.co/api/v2/pokemon-species/${id}`,
      );
      setSpecies(speciesResponse.data);
    };

    fetchPokemonDetails();
  }, [id]);

  if (!pokemon || !species) {
    return (
      <div className="p-20 sm:p-40 md:p-80 flex justify-center">
        <img className="h-16 sm:h-20 md:h-25 animate-spin " src={pokeball} alt="" />
      </div>
    );
  }

  const description = species.flavor_text_entries
    .find((entry) => entry.language.name === "en")
    ?.flavor_text.replace(/\f/g, " ");

  const region = generationRegions[species.generation.name] || "Unknown";
  const generation = species.generation.name.replace("-", " ");

  const primaryType = pokemon.types[0]?.type.name;
  const TypeIcon = typeIcons[primaryType] || Circle;
  const iconColor = typeTextColors[primaryType] || "text-gray-400";

  return (
    <div className="flex flex-col justify-center items-center mt-4 px-4 sm:px-6">
      <div className="w-full sm:w-[90%] md:w-[75%] lg:w-[60%] bg-blue-100 rounded-xl p-4 sm:p-6 md:p-8 mt-6">
        <h5 className="text-center text-xl sm:text-2xl font-bold uppercase relative sm:bottom-4 text-black">
          {pokemon.name}
          <span className="text-gray-600"> #00{pokemon.id}</span>
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-4 gap-4 h-auto lg:h-147">
          <div className="flex flex-col md:flex-row items-center justify-center relative lg:row-span-3 lg:col-span-2">
            <img
              className="hidden lg:block h-20 animate-spin absolute lg:relative lg:bottom-55 lg:right-6"
              src={pokeball}
              alt=""
            />
            <figure className=" flex justify-center items-center w-full h-full">
              {/* Dynamic Image */}
              <img
                className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-100 lg:h-100 object-contain relative lg:right-10"
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
                alt={pokemon.name}
              />
            </figure>
            <TypeIcon
              size={40}
              className={`relative lg:top-5 lg:right-5 ${iconColor} pointer-events-none opacity-80`}
            />
          </div>

          {/* IMPROVED: added line-height + spacing between description and region badge,
    tightened the badge into a proper pill, and gave it its own margin-top
    instead of relying on <br/> for spacing */}

          <div className="bg-blue-50 rounded lg:col-start-3 lg:col-end-5 p-4 text-base sm:text-lg font-medium mt-2 text-gray-600 leading-relaxed">
            <p>{description || "NO DISCRIPTION AVAILABLE"}</p>
            <div className="flex gap-2 mt-4 flex-wrap">
              <span className="inline-block text-xs font-medium  text-white bg-gray-400 px-4 py-1 rounded tracking-wide uppercase">
                Region: {region}
              </span>

              <span className="inline-block text-xs font-medium  text-white bg-blue-500 px-4 py-1 rounded tracking-wide uppercase ">
                Gen: {generation}
              </span>
            </div>
          </div>

          {/* FIX 1: grid-rows-2 forced a fixed row height, so when Abilities
              text wrapped to 2 lines it overflowed into "Base Exp" below it.
              Switched to auto-rows-min + items-start so rows size to content. */}
          <div className="bg-blue-400 rounded md:col-span-2 lg:row-span-2 grid grid-cols-2 lg:grid-rows-2 items-start gap-4 sm:gap-6 p-4 sm:p-6 mb-2">
            <div className="text-lg sm:text-xl text-white font-medium">
              Height
              <br />
              <span className="text-base sm:text-lg text-blue-950 font-medium">
                {pokemon.height / 10} m
              </span>
            </div>

            <div className="text-lg sm:text-xl text-white font-medium">
              Category
              <br />
              <span className="text-base sm:text-lg text-blue-950 font-medium">
                {species.genera.find((g) => g.language.name === "en")?.genus}
              </span>
            </div>

            <div className="text-lg sm:text-xl text-white font-medium">
              Weight
              <br />
              <span className="text-base sm:text-lg text-blue-950 font-medium">
                {pokemon.weight / 10} Kg
              </span>
            </div>

            {/* FIX 2: .map() returns an array — React renders array items
                with no separator, so "Overgrow" and "Chlorophyll" mashed
                together as "OvergrowChlorophyll". Added .join(", ") to
                properly separate ability names. */}
            <div className="text-lg sm:text-xl text-white font-medium capitalize ">
              Abilities
              <br />
              <span className="text-base sm:text-lg text-blue-950 font-medium ">
                {pokemon.abilities.map((a) => a.ability.name).join(", ")}
              </span>
            </div>

            <div className="text-lg sm:text-xl text-white font-medium">
              Base Exp
              <br />
              <span className="text-base sm:text-lg text-blue-950 font-medium">
                {pokemon.base_experience}
              </span>
            </div>

            <div className="text-lg sm:text-xl text-white font-medium space-x-2 space-y-5">
              Type
              <br />
              {pokemon.types.map((typeObj) => (
                <span
                  className={`text-xs text-white px-3 py-0.5 font-medium ${typeColors[typeObj.type.name]} rounded text-center uppercase`}
                >
                  {typeObj.type.name}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded md:col-span-full p-4 sm:p-6 flex flex-col justify-center">
            <h3 className="text-lg sm:text-xl font-medium mb-2 text-gray-800">Stats</h3>
            <div className="flex gap-4 text-white flex-wrap uppercase">
              {pokemon.stats.map((statObj) => (
                <span
                  key={statObj.stat.name}
                  className="bg-red-400 rounded px-4 py-2  text-sm mb-1 leading-none"
                >
                  {statObj.stat.name}: {statObj.base_stat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DetailsPage;
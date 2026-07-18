//REAL FILES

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

import pokeball from "./assets/pokeball.png";

import axios from "axios";
import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import Cards from "./Components/Cards";
import { Route, Routes } from "react-router-dom";
import DetailsPage from "./Components/DetailsPage";

const App = () => {
  const typeColors = {
    grass: "bg-green-400",
    fire: "bg-red-400",
    water: "bg-blue-400",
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

  const [Details, setDetails] = useState([]);

  useEffect(() => {
    const fetchPokemonData = async () => {
      const response = await axios.get(
        "https://pokeapi.co/api/v2/pokemon?limit=1000",
      );
      const detailPromises = response.data.results.map(async (pokemon) => {
        const res = await axios.get(pokemon.url);
        return res.data;
      });

      const allDetails = await Promise.all(detailPromises);
      setDetails(allDetails);
    };

    fetchPokemonData();
  }, []);

  let PokemonDetails = (
    <div className="p-80">
      <img className="h-25 animate-spin " src={pokeball} alt="" />
    </div>
  );

  if (Details.length > 0) {
    PokemonDetails = Details.map((pokemon) => {
      const primaryType = pokemon.types[0]?.type.name;
      const TypeIcon = typeIcons[primaryType] || Circle;
      const iconColor = typeTextColors[primaryType] || "text-gray-400";

      return (
        <Cards
          key={pokemon.id}
          pokemon={pokemon}
          TypeIcon={TypeIcon}
          iconColor={iconColor}
          typeColors={typeColors}
        />
      );
    });
  }

  return (
    <div
      className="flex flex-col items-center min-h-screen "
      style={{
        backgroundColor: "white",
        backgroundImage: `
      linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)
    `,
        backgroundSize: "40px 40px",
      }}
    >
      <Navbar pokeball={pokeball} />

      <Routes>
        <Route
          path="/"
          element={
            <div className="h-max w-[90%] bg-blue-100 m-7 rounded-4xl p-10 flex justify-center flex-wrap gap-10">
              {PokemonDetails}
            </div>
          }
        />
        {/*
          FIX (this was the "no UI visible on details page" bug):
          this route used to be path="/detailspage" — a totally different
          URL from what Cards.jsx actually navigates to
          (navigate(`/details/${pokemon.id}`)). Since no <Route> matched
          "/details/25", React Router rendered nothing at all. Fixed to
          "/details/:id" and DetailsPage now reads that :id via useParams()
          to fetch and show the correct pokemon instead of a hardcoded one.
        */}
        <Route path="/details/:id" element={<DetailsPage  TypeIcon
          iconColor />} />
      </Routes>
    </div>
  );
};

export default App;

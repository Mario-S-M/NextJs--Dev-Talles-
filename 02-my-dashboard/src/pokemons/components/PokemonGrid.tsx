import { SimplePkemon } from "../interfaces/simple-pokemon";
import PokemonCard from "./PokemonCard";

interface Props {
    pokemons: SimplePkemon[];
}

export default function PokemonGrid({pokemons}:Props) {
  return (
    <div>
      <div className="flex flex-wrap gap-10 items-center justify-center">
        {pokemons.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon}/>
        ))}
      </div>
    </div>
  );
}

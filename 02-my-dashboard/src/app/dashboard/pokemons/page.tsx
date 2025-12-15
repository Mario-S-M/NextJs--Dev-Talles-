import { PokemonsResponse, SimplePkemon } from "@/pokemons";
import PokemonGrid from "@/pokemons/components/PokemonGrid";
import Image from "next/image";


export const metadata = {
 title: '151 Pokémons',
 description: 'Lo que sea',
};


const getPokemons = async (limit = 20, offset = 0): Promise<SimplePkemon[]> => {
  const data: PokemonsResponse = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  ).then((res) => res.json());

  const pokemons = data.results.map((pokemon) => ({
    id: pokemon.url.split("/").at(-2)!,
    name: pokemon.name,
  }));

  // throw new Error('Este es un error que no debería suceder')

  return pokemons;
};

export default async function PokemonsPage() {
  const pokemons = await getPokemons(151);
  return (
    <div className="flex flex-col">
      <span className="text-5xl my-2">
        Listado de Pokemons <small className="text-blue-500">estático</small>
      </span>
      <PokemonGrid pokemons={pokemons} />
    </div>
  );
}

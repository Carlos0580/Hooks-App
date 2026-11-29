import { useEffect, useState } from "react";

interface Pokemon {
    id: number;
    name: string;
    imageUrl: string;
}


interface props{
    id: number
}




export const usePokemon = ({ id }: props ) => {
const [pokemon, setPokemon] = useState<Pokemon | null>(null);
const [isloading, setIsloading] = useState(true)

    const getPokemonById = async(id: number ) => {
        setIsloading(true);

        const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await resp.json();

        setPokemon({
            id: id,
            name: data.namne,
            imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ id }.png`,
        });

        setIsloading(false);

    };
    useEffect(() => {
        
        getPokemonById( id )     
    }, [ id ])
    




  return {
// Properties
    isloading,
    pokemon,
    formattedId: id.toString().padStart(3, '0'),

  }
}

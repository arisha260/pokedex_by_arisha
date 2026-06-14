import type { PokemonApiItem, PokemonCard } from "../types/types";

type Props = {
    limit: number,
    offset: number,
}

export const loadCards = async ({ limit, offset }: Props): Promise<PokemonCard[]> => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    const data = await res.json();
    console.log(data)

    const newCards: PokemonCard[] = data.results.map((poke: PokemonApiItem) => {
        const id = Number(
            poke.url.split('/').filter(Boolean).pop()
        );
        return {
            id,
            name: poke.name,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        };
    });

    return newCards
};
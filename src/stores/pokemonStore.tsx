import { create } from 'zustand'
import type { PokemonCard } from '../types/types'

type State = {
    allPokemons: PokemonCard[],
}

type Action = {
    setPokemon: (pokemon: PokemonCard[]) => void;
}

export const usePokemon = create<State & Action>((set) => ({
    allPokemons: [],
    setPokemon: (pokemons) => set({
        allPokemons: pokemons,
    }),
}))

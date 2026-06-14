import { create } from 'zustand'
import type { PokemonCard } from '../types/types';
import { persist } from 'zustand/middleware';

type FavoritesStore = {
    favorites: PokemonCard[];
    toggleFavorite: (pokemon: PokemonCard) => void;
}

export const useFavorites = create(
    persist<FavoritesStore>(
        (set) => ({
            favorites: [],

            toggleFavorite: (pokemon) =>
                set((state) => {
                    const exists = state.favorites.some(
                        item => item.id === pokemon.id
                    );

                    return exists
                        ? {
                              favorites: state.favorites.filter(
                                  item => item.id !== pokemon.id
                              ),
                          }
                        : {
                              favorites: [
                                  ...state.favorites,
                                  pokemon,
                              ],
                          };
                }),
        }),
        {
            name: "pokemon-favorites",
        }
    )
);
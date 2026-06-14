import { useEffect, useState } from "react";
import { useParams } from "react-router";

import type { FlavorTextEntry, PokemonCard, PokemonPage } from "../../types/types";
import { BackBtn } from "./back-btn";
import { PokemonPageLoader } from "./pokemon-page-loader";
import { useFavorites } from "../../stores/favoritesStore";



const pokemonTypeColors: Record<string, string> = {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD",
    stellar: "#40B5A5",
};

const statNames: Record<string, string> = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Special Attack",
    "special-defense": "Special Defense",
    speed: "Speed",
};


export function PokemonPage() {


    const { pokeId } = useParams();

    const [pokemon, setPokemon] = useState<PokemonPage | null>(null);
    const [description, setDescription] = useState("");
    const [isLoader, setIsLoader] = useState(false);

    const [isShiny, setIsShany] = useState(false);

    const { favorites, toggleFavorite } = useFavorites();

    const isFavorite = favorites.some(
        item => item.id === pokemon?.id
    );


    const maleSprite = isShiny
        ? pokemon?.sprites.front_shiny
        : pokemon?.sprites.front_default;

    const femaleSprite = isShiny
        ? pokemon?.sprites.front_shiny_female
        : pokemon?.sprites.front_female;

    const swapOnShuny = () => {

        if (!pokemon?.sprites.front_shiny) {
            return
        }

        setIsShany(prev => !prev);
    }

    useEffect(() => {

        const loadPokemon = async () => {

            setIsLoader(true);
            try {

                const [pokemonResponse, speciesResponse] = await Promise.all([
                    fetch(`https://pokeapi.co/api/v2/pokemon/${pokeId}/`),
                    fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokeId}`)
                ]);
                const data = await pokemonResponse.json();
                
                setPokemon(data);

                const speciesData = await speciesResponse.json();

                const englishEntry = speciesData.flavor_text_entries.find(
                    (entry: FlavorTextEntry) => entry.language.name === "en"
                );

                setDescription(
                    englishEntry?.flavor_text.replace(/\f/g, " ") ?? ""
                );

            } catch (e: unknown) {
                console.log(e)
            } finally {
                setIsLoader(false);
            }
                 
        }

        loadPokemon();

    }, [pokeId]);


    const height = (pokemon?.height || 0) / 10;
    const weight = (pokemon?.weight || 0) / 10;

    const favoriteCard: PokemonCard | null = pokemon
    ? {
          id: pokemon.id,
          name: pokemon.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`,
      }
    : null;

    return (
        <section className="py-25 max-w-300 w-full mx-auto">

            { isLoader ? 
                <PokemonPageLoader /> 
                :

            <div className="px-2.5 w-full flex flex-col gap-7.5">

                <BackBtn />

                <div className="flex items-center self-center gap-4.75">
                    <p className="text-black text-[32px] font-[VCR_OSD_Mono_Nova]">
                        {pokemon?.name} {pokemon ? `#${pokemon.id.toString().padStart(4, "0")}` : ""}
                    </p>
                    <svg onClick={() => {
                        if (favoriteCard) {
                            toggleFavorite(favoriteCard)
                        } 
                    }}
                    className={`cursor-pointer ${isFavorite ? "text-red-600" : "text-black"}`} xmlns="http://www.w3.org/2000/svg" width="32" height="27" viewBox="0 0 32 27" fill="none">
                        <path d="M9.9804 20.936C7.70095 19.7365 3.34861 17.0802 1.7106 15.0852C0.907231 14.1067 0.920581 11.2927 1.09997 7.67425C1.23443 4.96195 2.84489 3.06643 4.53183 1.73826C5.94142 0.628446 7.91839 1.00441 9.84451 1.36318C12.4343 1.84557 13.9631 3.53754 14.6263 4.26051C15.2377 4.92708 15.4163 6.54902 15.2967 8.54037C15.2243 9.74689 14.4523 10.423 14.1497 10.7274C13.0236 11.8603 16.1338 7.53473 19.2069 5.78256C24.1824 2.94574 29.546 4.86752 30.2092 5.4093C30.8722 5.95091 30.9992 7.27743 30.8796 8.72519C30.7235 10.6149 28.3537 12.3473 23.1117 15.848C17.2506 19.7622 15.4235 20.088 13.7312 21.5938C12.5208 23.1068 11.6728 24.1939 11.372 24.9169C11.1908 25.2811 10.9516 25.6399 10.7052 26.0095" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                </div>

                <div className="flex flex-col items-center gap-20 md:flex-row">

                    { femaleSprite || maleSprite ?
                    
                        <div className="flex flex-col gap-7.5 w-full">
                            <div className="flex flex-row items-center justify-center lg:flex-row select-none">
                            
                                <img src={maleSprite} alt={pokemon?.name} className="male-poke max-w-50 w-full"/>

                                { pokemon?.sprites.front_female && 
                                    <img src={femaleSprite} alt={pokemon?.name} className="female-poke max-w-50 w-full"/>
                                }

                            </div>

                            {pokemon?.sprites.front_shiny && (
                                <div
                                    onClick={swapOnShuny}
                                    className="cursor-pointer text-14 text-center"
                                >
                                    {isShiny ? "show default" : "show shiny"}
                                </div>
                            )}

                        </div>

                        :

                        <></>

                    }

                    <div className="flex flex-col gap-7.5 items-start">
                        <div className="main-text">{description}</div>

                        <div className="flex flex-col gap-2.5">
                            <div className="main-text">Type</div>
                            <div className="flex gap-3.75 font-bold main-text">
                                { 
                                    pokemon?.types.map((item) => {

                                        const type = item.type.name;

                                        return <div 
                                            key={item.slot} 
                                            className={`px-3.75 py-1.75 rounded-[10px]`}
                                            style={{backgroundColor: pokemonTypeColors[type]}}>{item.type.name}</div>
                                    }
                                    ) 
                                }
                            </div>
                        </div>

                        <div className="px-2.5 py-1.75 rounded-[10px] bg-[#CECECE] main-text flex gap-7.5 items-center">
                            <span>Height: {height} m </span>
                            <span>Weight: {weight} kg </span>
                        </div>


                        <div className="flex flex-col gap-2.5">
                            <div className="main-text">Abilities</div>

                            <div className="p-2.5 bg-[#8CACFF] rounded-[10px] main-text flex flex-col gap-2.5">

                                { pokemon?.abilities.map((item) => {

                                    return (
                                    <div className="flex items-center gap-2.5" key={item.slot}>
                                        <div>{item.ability.name}</div>
                                        <div className="ml-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                                                <path d="M10.5 1.5C15.5404 1.5 19.5 5.3737 19.5 10C19.5 14.6263 15.5404 18.5 10.5 18.5C5.45963 18.5 1.5 14.6263 1.5 10C1.5 5.3737 5.45963 1.5 10.5 1.5Z" stroke="black" strokeWidth="3"/>
                                                <rect x="9" y="8" width="3" height="8" rx="1.5" fill="black"/>
                                                <rect x="9" y="4" width="3" height="3" rx="1.5" fill="black"/>
                                            </svg>
                                        </div>
                                    </div>
                                    )
                                })}

                            </div>
                        </div>

                    </div>

                </div>

                <div className="w-full flex flex-col items-start gap-7.5">
                    <div className="main-text">Stats</div>

                    <div className="p-2.5 bg-[#E5E5E5] rounded-[10px] grid grid-cols-6 gap-2">

                        {

                            pokemon?.stats.map((stat) => {

                                const percent = (stat.base_stat / 255) * 100;

                                return (

                                    <div key={stat.stat.name} className="w-full flex flex-col items-center gap-1.5">

                                        <div className="relative w-full h-63.75 bg-white border-[3px] border-black rounded-[10px] overflow-hidden">
                                            <div
                                                className="absolute left-0 bottom-0 w-full bg-black"
                                                style={{
                                                    height: `${percent}%`,
                                                }}
                                            />
                                        </div>

                                        <div className="main-text_16 text-center">{statNames[stat.stat.name]}</div>

                                    </div>

                                )

                            })

                        }

                    </div>

                </div>

            </div>
            
            }
        </section>
    )

}
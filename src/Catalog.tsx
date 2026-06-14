// import { JikanClient } from '@rushelasli/jikants';
import { useEffect, useRef, useState } from "react";
import { CatalogCard } from './components/catalog/card';
import type { PokemonCard } from "./types/types";
import { loadCards } from "./utilities/LoadCards";
import { CatalogLoader } from "./components/catalog/catalog-loader";
import { CatalogFinder } from "./components/catalog/catalog-finder";
import { usePokemon } from "./stores/pokemonStore";



export default function Catalog() {

    const allPokemons = usePokemon(
        state => state.allPokemons
    );

    const setPokemon = usePokemon(
        state => state.setPokemon
    );

    const [visiblePokemon, setVisiblePokemon] = useState<PokemonCard[]>([]);

    const [isLoader, setIsLoader] = useState(true);

    const offsetRef = useRef(30);
    const limit = 30;

    const containerRef = useRef<HTMLDivElement | null>(null);
    const loaderRef = useRef<HTMLDivElement | null>(null);

    const handleLoadMore = () => {

        if (offsetRef.current >= allPokemons.length) {
            return;
        }

        setIsLoader(true)
        setVisiblePokemon(allPokemons.slice(0, offsetRef.current + limit));
        offsetRef.current += limit;
        setIsLoader(false);
    };    
    
    useEffect(() => {
        const loadAllPokemon = async () => {
            try {
                const data = await loadCards({
                    limit: 2000,
                    offset: 0,
                });

                setPokemon(data);

                // показываем первые 30
                setVisiblePokemon(data.slice(0, limit));

                offsetRef.current = limit;
            } finally {
                setIsLoader(false);
            }
        };

        loadAllPokemon();
    }, []);


    useEffect(() => {

        if (isLoader) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    handleLoadMore();
                }
            },
            {
                rootMargin: "200px",
                threshold: 0.1,
            }
        );

        if (loaderRef.current) {
            observer.observe(loaderRef.current)
        }

        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allPokemons])
    
    return (
        <section className="relative w-full h-full z-50">

            <div className="py-40 px-2.5 max-w-300 mx-auto flex items-center justify-center flex-col gap-10">

                <CatalogFinder pokeData={allPokemons}/>

                <div className="flex items-center justify-center flex-wrap" ref={containerRef}>

                    {
                        visiblePokemon.map((poke) => {
                        const pokeId = poke.image.split('/').filter(Boolean).pop();

                        return (
                            <CatalogCard 
                                key={pokeId}
                                number={poke.id}
                                src={poke.image}
                                name={poke.name}
                            />
                        ) 
                    })}

                    {isLoader && <CatalogLoader />}

                </div>

                {!isLoader && (
                    <div
                        ref={loaderRef}
                        className="h-5 w-full"
                    />
                )}

            </div>


        </section>
    )
}

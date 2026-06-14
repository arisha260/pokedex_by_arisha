import { useEffect, useRef, useState } from "react";
import { CatalogFinder } from "./components/catalog/catalog-finder";
import { useFavorites } from "./stores/favoritesStore";
import type { PokemonCard } from "./types/types";
import { CatalogLoader } from "./components/catalog/catalog-loader";
import { CatalogCard } from "./components/catalog/card";



export function Favorites() {

    const { favorites } = useFavorites();

    const [visiblePokemon, setVisiblePokemon] = useState<PokemonCard[]>([]);
    const [isLoader, setIsLoader] = useState(true);

    const containerRef = useRef<HTMLDivElement | null>(null);
    const loaderRef = useRef<HTMLDivElement | null>(null);
    
    const offsetRef = useRef(30);
    const limit = 30;


    const handleLoadMore = () => {

        if (offsetRef.current >= favorites.length) {
            return;
        }

        setVisiblePokemon(favorites.slice(0, offsetRef.current + limit));
        offsetRef.current += limit;
    }; 

    useEffect(() => {
        const loadAllPokemon = async () => {
            try {
                   
                setVisiblePokemon(favorites.slice(0, limit));
    
                offsetRef.current = limit;
            } finally {
                setIsLoader(false);
            }
        };

        loadAllPokemon()
    }, [favorites])

    useEffect(() => {

        if (isLoader) {
            return
        }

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
        )

        if (loaderRef.current) {
            observer.observe(loaderRef.current)
        }

        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    

    return (
        <section className="relative w-full h-full z-50">

            { favorites.length === 0 ?
 
                <div className="text-14 flex items-center justify-center py-40">No favorite Pokémon yet</div>

                :
        
                <div className="py-40 px-2.5 max-w-300 mx-auto flex items-center justify-center flex-col gap-10">

                    <CatalogFinder pokeData={favorites}/>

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

            }


        </section>
    )
}
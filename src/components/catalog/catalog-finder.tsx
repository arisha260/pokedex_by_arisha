import { useState } from "react"
import type { PokemonCard } from "../../types/types";
import { Link } from "react-router";

type Props = {
    pokeData: PokemonCard[];
}

export function CatalogFinder ({pokeData}: Props) {

    const [value, setValue] = useState("")

    const foundPoke = 
        value.trim() === "" ? 
        [] :
        pokeData.filter((poke) => {
            return (
                poke.name.toLowerCase().includes(value.toLowerCase()) ||
                poke.id.toString().includes(value.toLowerCase())
            )

    }).slice(0, 6);
    
           

    // useEffect(() => {
    //     if (value.length === 0) {
    //         foundPoke = [];
    //     }
    // }, [])

    return (
        <div className="w-full border-b-2 border-[#797979]">

            <div className="relative w-full flex items-center gap-2.5">

                <input 
                    className="w-full px-2.5 text-[16px] font-[VCR_OSD_Mono_Nova] outline-0"
                    type="text" value={value} onChange={(e) => setValue(e.target.value)}
                    placeholder="Find someone"/>

                <div className="px-1.75">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="22" viewBox="0 0 20 22" fill="none">
                        <path d="M11.6638 14.8527C11.2769 15.1113 10.3728 15.3698 9.04397 15.4039C7.79437 15.4359 6.41834 14.4016 5.47832 13.8825C4.58706 13.3904 3.05489 12.0764 1.49371 9.87071C0.888947 9.01629 0.970725 7.41034 1.06696 5.6946C1.12579 4.64579 1.81061 4.03329 2.45608 3.35477C4.38838 1.32353 7.18824 1.24338 8.31976 1.08201C10.8586 0.719938 12.1731 1.62833 13.2483 2.40698C14.3068 3.17356 15.3499 5.24841 16.1334 7.03803C16.6405 8.19628 16.6525 9.78614 16.6866 11.1228C16.7085 11.9847 15.4938 12.9668 14.583 13.3294C13.844 13.6236 12.9003 13.6201 12.1517 13.9438C12.0022 14.0085 12.0526 14.2656 12.1488 14.3968C12.7377 15.1998 13.9929 15.887 14.8036 16.4703C15.7446 17.314 17.1619 18.6011 18.239 19.5489C18.4023 19.7112 18.5306 19.9037 18.8573 20.102" stroke="#797979" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                </div>
            
                <div className="finder-result-bg flex items-center gap-2">

                    { foundPoke.map((item) => 
                        <FoundPokeCard key={item.id} number={item.id} text={item.name} />

                    )}

                </div>

            </div>

        </div>
    )
}

type CardProps = {
    text: string,
    number: number,
}

function FoundPokeCard ({text, number}: CardProps) {
    return (
        <Link to={`/catalog/${number}`} className="text-14">{text}</Link>
    )
}
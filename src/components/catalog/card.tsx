import { useState } from "react";
import { Link } from "react-router";



type CardProps = {
    number: number;
    src: string,
    name: string,
}

export function CatalogCard ({number, src, name}: CardProps) {

    const [error, setError] = useState(false);

    return (
        <Link to={`/catalog/${number}`} className="catelog-card w-50 h-auto flex flex-col transition font-[VCR_OSD_Mono_Nova]">

            { !error ? 
                <img src={src} alt={`anime - ${name}`} onError={() => setError(true)} className="catelog-card_img"/>
                :
                <div className="w-50 h-50 text-14 text-center flex items-center justify-center">
                    This Pokemon has no picture xD
                    sry
                </div>
            }        

            {/* info-block */}
            <div className="flex flex-col gap-0 leading-none">
                <div className="text-[16px] text-[color: #797979;]">#{number}</div>
                <div className="text-[20px] text-black">{name}</div>
            </div>
        </Link>
    )
}
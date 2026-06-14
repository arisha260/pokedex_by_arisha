


export function PokemonPageLoader () {

    return (

        <div className="flex w-full flex-col items-center justify-center gap-7.5">
            <div className="catalog-loader-card w-25 h-10"></div>
            <div className="w-full flex gap-5">
                <div className="catalog-loader-card w-70 h-70"></div>
                <div className="ml-auto w-full flex flex-col gap-7.5">
                    <div className="catalog-loader-card w-full h-20"></div>
                    <div className="catalog-loader-card w-full h-10"></div>
                    <div className="catalog-loader-card w-full h-10"></div>
                </div>
            </div>
        </div>

    )

}
export function CatalogLoader () {

    return (
        <div className="flex flex-wrap items-center justify-center gap-5">
            <CatalogLoaderCard />
            <CatalogLoaderCard />
            <CatalogLoaderCard />
            <CatalogLoaderCard />
            <CatalogLoaderCard />
        </div>
    )

}


function CatalogLoaderCard () { 
    return (
        <div className="catalog-loader-card w-50 h-50 bg-gray-300 rounded transition"></div>
    )
}
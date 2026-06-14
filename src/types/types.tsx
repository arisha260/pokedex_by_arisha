export type PokemonApiItem = {
    name: string;
    url: string;
};

export type PokemonResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonApiItem[];
};


export type PokemonCard = {
    id: number;
    name: string;
    image: string;
};


export type PokemonPage = {
    id: number;
    name: string;
    height: number;
    weight: number;

    sprites: {
        back_default: string | undefined;
        back_female: string | undefined;
        back_shiny: string | undefined;
        back_shiny_female: string | undefined;
        front_default: string | undefined;
        front_female: string | undefined;
        front_shiny: string | undefined;
        front_shiny_female: string | undefined;
    };

    types: {
        slot: number;
        type: {
            name: string;
        };
    }[];

    abilities: {
        slot: number;
        is_hidden: boolean;
        ability: {
            name: string;
            url: string;
        };
    }[];

    stats: {
        base_stat: number;  
        effort: number;
        stat: {
            name: string;
            url: string;
        }
    }[]
};


export type FlavorTextEntry = {
    flavor_text: string;
    language: {
        name: string;
    };
};
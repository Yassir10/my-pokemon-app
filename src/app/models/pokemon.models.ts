export interface PokemonListItem {
  id: string;
  name: string;
  image: string;
}

export interface PokemonDetails {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
}


export interface PokemonPage {
  count: number;
  results: PokemonListItem[];
}

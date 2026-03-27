import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import {
  PokemonDetails,
  PokemonListItem,
  PokemonPage,
} from '../models/pokemon.models';
import {
  PokemonResponse,
  PokemonListResponse,
} from '../models/pokemon-api.models';

const extractPokemonId = (url: string): string => {
  const match = url.match(/\/pokemon\/(\d+)\//);
  return match ? match[1] : '';
};
const IMAGE_BASE_URL =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

@Injectable({
  providedIn: 'root',
})
export class PokemonApiService {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly baseUrl = 'https://pokeapi.co/api/v2/pokemon';

  getPokemonList(limit = 20, offset = 0): Observable<PokemonPage> {
    return this.http
      .get<PokemonListResponse>(`${this.baseUrl}?limit=${limit}&offset=${offset}`)
      .pipe(
        map((pokemonList) => ({
          count: pokemonList.count,
          results: pokemonList.results.map((pokemon): PokemonListItem => {
            const id = extractPokemonId(pokemon.url);
            const image = `${IMAGE_BASE_URL}/${id}.png`;

            return {
              id,
              name: pokemon.name,
              image,
            };
          }),
        })),
      );
  }

  getPokemonById(id: string): Observable<PokemonDetails> {
    return this.http.get<PokemonResponse>(`${this.baseUrl}/${id}`).pipe(
      map((pokemon: PokemonResponse) => ({
        id: pokemon.id,
        name: pokemon.name,
        image: pokemon.sprites.front_default,
        types: pokemon.types.map((typeInfo) => typeInfo.type.name),
        height: pokemon.height,
        weight: pokemon.weight,
      })),
    );
  }
}

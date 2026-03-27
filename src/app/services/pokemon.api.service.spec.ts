import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { PokemonApiService } from './pokemon.api.service';
import {
  PokemonListResponse,
  PokemonResponse,
} from '../models/pokemon-api.models';

describe('PokemonApiService', () => {
  let service: PokemonApiService;
  let httpMock: HttpTestingController;

  const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';
  const IMAGE_BASE_URL =
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PokemonApiService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(PokemonApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch pokemon list and map it correctly', () => {
    const mockResponse: PokemonListResponse = {
      count: 2,
      next: 'https://pokeapi.co/api/v2/pokemon?offset=2&limit=2',
      previous: null,
      results: [
        {
          name: 'bulbasaur',
          url: 'https://pokeapi.co/api/v2/pokemon/1/',
        },
        {
          name: 'ivysaur',
          url: 'https://pokeapi.co/api/v2/pokemon/2/',
        },
      ],
    };

    let actualResponse: any;

    service.getPokemonList(2, 0).subscribe((response) => {
      actualResponse = response;
    });

    const req = httpMock.expectOne(`${BASE_URL}?limit=2&offset=0`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);

    expect(actualResponse).toEqual({
      count: 2,
      results: [
        {
          id: '1',
          name: 'bulbasaur',
          image: `${IMAGE_BASE_URL}/1.png`,
        },
        {
          id: '2',
          name: 'ivysaur',
          image: `${IMAGE_BASE_URL}/2.png`,
        },
      ],
    });
  });

  it('should use default pagination values when none are provided', () => {
    const mockResponse: PokemonListResponse = {
      count: 0,
      next: null,
      previous: null,
      results: [],
    };

    service.getPokemonList().subscribe();

    const req = httpMock.expectOne(`${BASE_URL}?limit=20&offset=0`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);
  });

  it('should fetch one pokemon by id and map it correctly', () => {
    const mockResponse: PokemonResponse = {
      id: 25,
      name: 'pikachu',
      height: 4,
      weight: 60,
      sprites: {
        front_default: 'https://example.com/pikachu.png',
      },
      types: [
        {
          slot: 1,
          type: {
            name: 'electric',
            url: 'https://pokeapi.co/api/v2/type/13/',
          },
        },
      ],
    } as PokemonResponse;

    let actualResponse: any;

    service.getPokemonById('25').subscribe((response) => {
      actualResponse = response;
    });

    const req = httpMock.expectOne(`${BASE_URL}/25`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);

    expect(actualResponse).toEqual({
      id: 25,
      name: 'pikachu',
      image: 'https://example.com/pikachu.png',
      types: ['electric'],
      height: 4,
      weight: 60,
    });
  });

  it('should map multiple pokemon types correctly', () => {
    const mockResponse: PokemonResponse = {
      id: 1,
      name: 'bulbasaur',
      height: 7,
      weight: 69,
      sprites: {
        front_default: 'https://example.com/bulbasaur.png',
      },
      types: [
        {
          slot: 1,
          type: {
            name: 'grass',
            url: 'https://pokeapi.co/api/v2/type/12/',
          },
        },
        {
          slot: 2,
          type: {
            name: 'poison',
            url: 'https://pokeapi.co/api/v2/type/4/',
          },
        },
      ],
    } as PokemonResponse;

    let actualResponse: any;

    service.getPokemonById('1').subscribe((response) => {
      actualResponse = response;
    });

    const req = httpMock.expectOne(`${BASE_URL}/1`);
    expect(req.request.method).toBe('GET');

    req.flush(mockResponse);

    expect(actualResponse.types).toEqual(['grass', 'poison']);
  });
});

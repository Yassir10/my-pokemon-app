import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, finalize, tap } from 'rxjs';
import { PokemonApiService } from './pokemon.api.service';
import { PokemonListItem } from '../models/pokemon.models';

interface PokemonListState {
  pokemons: PokemonListItem[];
  loading: boolean;
  offset: number;
  limit: number;
  totalCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class PokemonStoreService {
  private api = inject(PokemonApiService);

  private readonly stateSubject = new BehaviorSubject<PokemonListState>({
    pokemons: [],
    loading: false,
    offset: 0,
    limit: 20,
    totalCount: 0
  });
  readonly state$ = this.stateSubject.asObservable();

  get snapshot(): PokemonListState {
    return this.stateSubject.value;
  }

  get pokemons(): PokemonListItem[] {
    return this.snapshot.pokemons;
  }

  get loading(): boolean {
    return this.snapshot.loading;
  }

  get hasMore(): boolean {
    return (
      this.snapshot.totalCount === 0 || this.snapshot.pokemons.length < this.snapshot.totalCount
    );
  }

  loadInitial(): void {
    if (this.snapshot.pokemons.length > 0 || this.snapshot.loading) {
      return;
    }

    this.loadMore();
  }

  loadMore(): void {
    if (this.snapshot.loading || !this.hasMore) {
      return;
    }

    this.updateState({
      loading: true
    });

    this.api
      .getPokemonList(this.snapshot.limit, this.snapshot.offset)
      .pipe(
        tap((page) => {
          this.updateState({
            pokemons: [...this.snapshot.pokemons, ...page.results],
            offset: this.snapshot.offset + this.snapshot.limit,
            totalCount: page.count
          });
        }),
        finalize(() => {
          this.updateState({
            loading: false
          });
        })
      )
      .subscribe();
  }

  reset(): void {
    this.stateSubject.next({
      pokemons: [],
      loading: false,
      offset: 0,
      limit: 20,
      totalCount: 0
    });
  }

  private updateState(patch: Partial<PokemonListState>): void {
    this.stateSubject.next({
      ...this.snapshot,
      ...patch
    });
  }
}

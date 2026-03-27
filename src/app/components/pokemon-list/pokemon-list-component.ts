import { Component, inject, OnInit } from '@angular/core';
import { DataViewModule } from 'primeng/dataview';
import { CommonModule } from '@angular/common';
import { map } from 'rxjs';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { PokemonStoreService } from '../../services/pokemon-store.service';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, DataViewModule, RouterLink, ButtonModule],
  templateUrl: './pokemon-list-component.html',
  styleUrl: './pokemon-list-component.scss',
})
export class PokemonListComponent implements OnInit {
  private pokemonStoreService = inject(PokemonStoreService);

  readonly state$ = this.pokemonStoreService.state$;
  readonly pokemons$ = this.state$.pipe(map((state) => state.pokemons));
  readonly loading$ = this.state$.pipe(map((state) => state.loading));
  readonly hasMore$ = this.state$.pipe(
    map((state) => state.totalCount === 0 || state.pokemons.length < state.totalCount),
  );

  ngOnInit() {
    this.pokemonStoreService.loadInitial();
  }

  loadMore(): void {
    this.pokemonStoreService.loadMore();
  }
}

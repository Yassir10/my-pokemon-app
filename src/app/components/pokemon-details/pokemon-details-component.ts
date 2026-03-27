import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { PokemonApiService } from '../../services/pokemon.api.service';
import { PokemonDetails } from '../../models/pokemon.models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-pokemon-details',
  imports: [
    CommonModule,
    TagModule,
    ButtonModule,
    RouterLink,
    CardModule,
    TitleCasePipe,
    DividerModule,
    ProgressBarModule,
  ],
  templateUrl: './pokemon-details-component.html',
  styleUrl: './pokemon-details-component.scss',
})
export class PokemonDetailsComponent implements OnInit {
  pokemon$!: Observable<PokemonDetails>;
  private route = inject(ActivatedRoute);
  private pokemonService = inject(PokemonApiService);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.pokemon$ = this.pokemonService.getPokemonById(id);
    } else {
      const random = Math.floor(Math.random() * 20) + 1 + '';
      this.pokemon$ = this.pokemonService.getPokemonById(random);
    }
  }
}

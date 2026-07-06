import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonImg,
  IonText,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  LoadingController,
  InfiniteScrollCustomEvent
} from '@ionic/angular/standalone';
import { SPokemon } from '../../services/pokemon';
import { Router } from '@angular/router';
import { IPokemon } from '../../interfaces/pokemon';

@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.page.html',
  styleUrls: ['./list-pokemons.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardContent,
    IonImg,
    IonText,
    IonInfiniteScroll,
    IonInfiniteScrollContent,
    CommonModule,
    FormsModule
  ]
})
export class ListPokemonsPage {

  private pokemonService: SPokemon = inject(SPokemon);
  private router: Router = inject(Router);
  private loadingCtroller: LoadingController = inject(LoadingController);

  //variable para almacenar todos los pokemons en pantalla
  pokemons: IPokemon[] = [];

  constructor() { }

  ionViewWillEnter() {
    this.getMorePokemons();
  }

  async getMorePokemons(event?: InfiniteScrollCustomEvent) {
    //constante para almacenar la promesa
    const promisePokemons = this.pokemonService.getPokemons();

    if (promisePokemons) {//validando que no sea null
      let loading: any;

      if (!event) {
        //se crea el controlador para el ion-loading
        loading = await this.loadingCtroller.create({
          message: 'Cargando...',
        });

        loading.present();//hace que se muestre el loading
      }

      //Se manda llamar la promesa
      promisePokemons.then((pokemons: IPokemon[] | null) => {
        if (pokemons) {
          //El nuevo arreglo de pokemons obtenidos, se
          //concatena con el de la clase interna
          //es decir, los que estaban, mas los nuevos
          this.pokemons = this.pokemons.concat(pokemons);
        }
      })
      .catch((error) => console.log(error))//Si ocurre un error
      .finally(() => {
        //Bloque que se ejecuta al completar o al tener error
        //asegura que el loading cierre
        loading?.dismiss();//cierra el loading
        event?.target.complete();//cierra el mensaje del scroll infinito
      });
    }
  }

  goToPage(pokemon: IPokemon) {
    this.router.navigate(['/detail-pokemon', pokemon.id]);
  }

}
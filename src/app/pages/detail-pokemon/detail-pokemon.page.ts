import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  LoadingController,
  IonFab,
  IonFabButton,
  IonIcon,
  IonImg,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonText,
  IonProgressBar
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { SPokemon } from '../../services/pokemon';
import { IPokemon } from '../../interfaces/pokemon';
import { addIcons } from 'ionicons';
import { closeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-detail-pokemon',
  templateUrl: './detail-pokemon.page.html',
  styleUrls: ['./detail-pokemon.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonFab,
    IonFabButton,
    IonIcon,
    IonImg,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol,
    IonText,
    IonProgressBar,
    CommonModule,
    FormsModule
  ]
})
export class DetailPokemonPage {

  // El router vinculará automáticamente el parámetro de ruta 'id' a esta propiedad
  @Input() id!: number;

  private servicioPokemon: SPokemon = inject(SPokemon);
  private loadingController: LoadingController = inject(LoadingController);
  private router: Router = inject(Router);

  pokemon!: IPokemon;

  constructor() {
    addIcons({ closeOutline });
  }

  async ionViewWillEnter() {
    //Se crea el controlador para el ion-loading
    const loading = await this.loadingController.create({
      message: 'Cargando...',
    });

    loading.present();//hace que se muestre el loading

    console.log(`El id es: ${this.id}`);

    this.servicioPokemon.getPokemon(this.id)
      .then((pokemon: IPokemon) => this.pokemon = pokemon)
      .finally(() => {
        loading.dismiss();//cierra el loading
      });
  }

  goBack() {
    this.router.navigateByUrl('list-pokemons');
  }

}
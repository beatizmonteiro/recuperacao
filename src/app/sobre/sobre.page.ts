import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonicModule, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonButton, 
  IonText, 
  IonList 
} from '@ionic/angular';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: true,
  imports: [
    CommonModule, // ✅ Para *ngIf e *ngFor
    FormsModule,  // ✅ Para [(ngModel)]
    IonicModule   // ✅ Para componentes Ionic
  ]
})
export class SobrePage {
  cep: string = '';
  endereco: any = null;
  erroCep: string = '';
  
  estados: any[] = [];
  erroIbge: string = '';
  
  pokemon: any = null;
  erroPokemon: string = '';

  constructor(private http: HttpClient) {}

  // ViaCEP API
  buscarCEP() {
    const cleanCEP = this.cep.replace(/\D/g, '');
    
    if (cleanCEP.length !== 8) {
      this.erroCep = 'CEP deve conter 8 dígitos';
      return;
    }

    this.erroCep = '';
    this.endereco = null;

    this.http.get(`https://viacep.com.br/ws/${cleanCEP}/json/`).subscribe({
      next: (data: any) => {
        if (data.erro) {
          this.erroCep = 'CEP não encontrado';
        } else {
          this.endereco = data;
        }
      },
      error: () => {
        this.erroCep = 'Erro ao buscar CEP. Tente novamente.';
      }
    });
  }

  // IBGE API
  carregarEstados() {
    this.erroIbge = '';
    
    this.http.get('https://servicodados.ibge.gov.br/api/v1/localidades/estados').subscribe({
      next: (data: any) => {
        this.estados = data
          .map((state: any) => ({
            sigla: state.sigla,
            nome: state.nome
          }))
          .sort((a: any, b: any) => a.nome.localeCompare(b.nome));
      },
      error: () => {
        this.erroIbge = 'Erro ao carregar estados. Tente novamente.';
      }
    });
  }

  // PokeAPI
  buscarPokemon() {
    this.erroPokemon = '';
    
    const randomId = Math.floor(Math.random() * 898) + 1;
    
    this.http.get(`https://pokeapi.co/api/v2/pokemon/${randomId}`).subscribe({
      next: (data: any) => {
        this.pokemon = data;
      },
      error: () => {
        this.erroPokemon = 'Erro ao buscar Pokémon. Tente novamente.';
      }
    });
  }
}
import { Component } from '@angular/core';
import { Produit } from '../model/produit.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produits',
  imports: [CommonModule],
  templateUrl: './produits.html',
  styleUrl: './produits.css',
})
export class Produits {
  produits: Produit[];

  constructor() {
    this.produits = [
      {
        idProduit: 1,
        nomProduit: 'PC Asus',
        prixProduit: 100,
        dateCreation: new Date('2024-01-01'),
      },
      {
        idProduit: 2,
        nomProduit: 'Imprimante HP',
        prixProduit: 200,
        dateCreation: new Date('2024-02-01'),
      },
      {
        idProduit: 3,
        nomProduit: 'Tablette Samsung',
        prixProduit: 300,
        dateCreation: new Date('2024-03-01'),
      },
    ];
  }
}

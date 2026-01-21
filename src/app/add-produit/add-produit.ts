import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produit } from '../model/produit.model';

@Component({
  selector: 'app-add-produit',
  imports: [FormsModule],
  templateUrl: './add-produit.html',
  styleUrl: './add-produit.css',
})
export class AddProduit implements OnInit {
  newProduit = new Produit();
  constructor() {}
  ngOnInit() {}
  addProduit() {
    console.log(this.newProduit);
  }
}

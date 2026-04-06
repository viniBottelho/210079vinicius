import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produto',
  standalone: false,
  templateUrl: './produto.html',
  styleUrl: './produto.css'
})
export class ProdutoComponent {
  produtos = [
    { id: 1, nome: 'Mouse Gamer', preco: 129.90, descricao: 'Mouse com iluminação RGB e 6 botões.', emEstoque: true },
    { id: 2, nome: 'Teclado Mecânico', preco: 249.90, descricao: 'Teclado mecânico com switches azuis.', emEstoque: false },
    { id: 3, nome: 'Headset', preco: 199.90, descricao: 'Headset com microfone e som surround.', emEstoque: true }
  ];

  constructor(private router: Router) {}

  comprar(id: number): void {
    this.router.navigate(['/produto-detalhe', id]);
  }
}
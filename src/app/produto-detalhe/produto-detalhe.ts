import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe',
  standalone: false,
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css'
})
export class ProdutoDetalheComponent implements OnInit {
  produtos = [
    { id: 1, nome: 'Mouse Gamer', preco: 129.90, descricao: 'Mouse com iluminação RGB e 6 botões.', emEstoque: true },
    { id: 2, nome: 'Teclado Mecânico', preco: 249.90, descricao: 'Teclado mecânico com switches azuis.', emEstoque: false },
    { id: 3, nome: 'Headset', preco: 199.90, descricao: 'Headset com microfone e som surround.', emEstoque: true }
  ];

  produto: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.produtos.find(p => p.id === id);
  }
}
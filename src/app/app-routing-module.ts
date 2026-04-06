import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ProdutoComponent } from './produto/produto';
import { ProdutoDetalheComponent } from './produto-detalhe/produto-detalhe';
import { SobreComponent } from './sobre/sobre';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'produtos', component: ProdutoComponent },
  { path: 'sobre', component: SobreComponent },
  { path: 'produto-detalhe/:id', component: ProdutoDetalheComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
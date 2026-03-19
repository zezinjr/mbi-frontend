import { Routes } from '@angular/router';

export const routes: Routes = [
  {path: 'consulta', loadComponent: () => import("./features/produtos/components/produtos/produtos.component").then(m => m.ProdutosComponent)},
  {path: 'produto', loadComponent: () => import("./features/produtos/components/produtos/produto-item/produto-item.component").then(m => m.ProdutoItemComponent)},
];

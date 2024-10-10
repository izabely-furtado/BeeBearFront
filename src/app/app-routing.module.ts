import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { ColaboradorComponent } from './pages/cadastro/colaboradores/colaboradores.component';
import { ContatosComponent } from './pages/cadastro/contato/contato.component';
import { CuponsComponent } from './pages/cadastro/cupons/cupons.component';
import { EnderecoComponent } from './pages/cadastro/enderecos/enderecos.component';
import { EventoDetalheComponent } from './pages/cadastro/eventos/detalhe/evento_detalhe.component';
import { EventoComponent } from './pages/cadastro/eventos/evento.component';
import { LotesIngressosComponent } from './pages/cadastro/lotes_ingressos/lotes_ingressos.component';
import { ParceiroComponent } from './pages/cadastro/parceiros/parceiros.component';
import { ProdutoComponent } from './pages/cadastro/produtos/produtos.component';
import { RegrasComponent } from './pages/cadastro/regras/regras.component';
import { EmpresaComponent } from './pages/empresa/empresa.component';
import { GoodbyeComponent } from './pages/goodbye/goodbye.component';
import { HelloComponent } from './pages/hello/hello.component';
import { PerfilComponent } from './pages/perfil/perfil.component';
import { ColaboradoresPermissoesComponent } from './pages/permissoes/gerenciamento/colaboradores_permissoes.component';
import { PermissoesComponent } from './pages/permissoes/permissoes.component';
import { RankingComponent } from './pages/ranking/ranking.component';
import { TipoRankingComponent } from './pages/ranking/tipo/tipo_ranking.component';
import { TempoRankingComponent } from './pages/ranking/tempo/tempo_ranking.component';
import { FaturamentoComponent } from './pages/faturamento/faturamento.component';
import { EventosFaturamentoComponent } from './pages/faturamento/eventos/eventos_faturamento.component';
import { GeralFaturamentoComponent } from './pages/faturamento/geral/geral_faturamento.component';
import { ProdutosFaturamentoComponent } from './pages/faturamento/produtos/produtos_faturamento.component';
import { TipoEventosComponent } from './pages/eventos/tipo/tipo_eventos.component';
import { EventosComponent } from './pages/eventos/eventos.component';
import { IndexComponent } from './pages/index/index.component';
import { PlanoContratadoComponent } from './pages/plano_contratado/plano_contratado.component';

const routes: Routes = [
  { path: '', component: IndexComponent },
  { path: 'hello', component: HelloComponent },
  { path: 'goodbye', component: GoodbyeComponent },
  { path: 'perfil', component: PerfilComponent },
  { path: 'plano_contratado', component: PlanoContratadoComponent},
  { path: 'empresa', component: EmpresaComponent },
  { path: 'eventos', component: EventosComponent },
  { path: 'eventos/tipo/:id', component: TipoEventosComponent },
  { path: 'ranking', component: RankingComponent },
  { path: 'ranking/tipo/:id', component: TipoRankingComponent },
  { path: 'ranking/No Tempo', component: TempoRankingComponent },
  { path: 'faturamento', component: FaturamentoComponent },
  { path: 'faturamento/Geral', component: GeralFaturamentoComponent },
  { path: 'faturamento/Eventos', component: EventosFaturamentoComponent },
  { path: 'faturamento/Produtos', component: ProdutosFaturamentoComponent },
  { path: 'permissoes', component: PermissoesComponent },
  { path: 'permissoes/:id', component: ColaboradoresPermissoesComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'cadastro/produtos', component: ProdutoComponent },
  { path: 'cadastro/regras', component: RegrasComponent },
  { path: 'cadastro/contato', component: ContatosComponent },
  { path: 'cadastro/cupons', component: CuponsComponent },
  { path: 'cadastro/lotes_ingressos', component: LotesIngressosComponent },
  { path: 'cadastro/enderecos', component: EnderecoComponent },
  { path: 'cadastro/colaboradores', component: ColaboradorComponent },
  { path: 'cadastro/parceiros', component: ParceiroComponent },
  { path: 'cadastro/eventos', component: EventoComponent },
  { path: 'cadastro/eventos/detalhe/:id', component: EventoDetalheComponent },
  
];


@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }

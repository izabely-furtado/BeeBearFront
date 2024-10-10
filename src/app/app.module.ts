import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';


import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AccordionModule } from 'primeng/accordion';
import { AnimateModule } from 'primeng/animate';
import { ConfirmationService, FilterService, MessageService } from 'primeng/api';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { AutoFocusModule } from 'primeng/autofocus';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { CardModule } from 'primeng/card';
import { CarouselModule } from 'primeng/carousel';
import { CascadeSelectModule } from 'primeng/cascadeselect';
import { ChartModule } from 'primeng/chart';
import { CheckboxModule } from 'primeng/checkbox';
import { ChipModule } from 'primeng/chip';
import { ChipsModule } from 'primeng/chips';
import { ColorPickerModule } from 'primeng/colorpicker';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { DockModule } from 'primeng/dock';
import { DragDropModule } from 'primeng/dragdrop';
import { DropdownModule } from 'primeng/dropdown';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { EditorModule } from 'primeng/editor';
import { FieldsetModule } from 'primeng/fieldset';
import { FileUploadModule } from 'primeng/fileupload';
import { FocusTrapModule } from 'primeng/focustrap';
import { GalleriaModule } from 'primeng/galleria';
import { ImageModule } from 'primeng/image';
import { InputMaskModule } from 'primeng/inputmask';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { KeyFilterModule } from 'primeng/keyfilter';
import { KnobModule } from 'primeng/knob';
import { ListboxModule } from 'primeng/listbox';
import { MegaMenuModule } from 'primeng/megamenu';
import { MenuModule } from 'primeng/menu';
import { MenubarModule } from 'primeng/menubar';
import { MessagesModule } from 'primeng/messages';
import { MultiSelectModule } from 'primeng/multiselect';
import { OrderListModule } from 'primeng/orderlist';
import { OrganizationChartModule } from 'primeng/organizationchart';
import { OverlayModule } from 'primeng/overlay';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { PaginatorModule } from 'primeng/paginator';
import { PanelModule } from 'primeng/panel';
import { PanelMenuModule } from 'primeng/panelmenu';
import { PasswordModule } from 'primeng/password';
import { PickListModule } from 'primeng/picklist';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { RadioButtonModule } from 'primeng/radiobutton';
import { RatingModule } from 'primeng/rating';
import { RippleModule } from 'primeng/ripple';
import { ScrollerModule } from 'primeng/scroller';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { ScrollTopModule } from 'primeng/scrolltop';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SidebarModule } from 'primeng/sidebar';
import { SkeletonModule } from 'primeng/skeleton';
import { SliderModule } from 'primeng/slider';
import { SpeedDialModule } from 'primeng/speeddial';
import { SplitButtonModule } from 'primeng/splitbutton';
import { SplitterModule } from 'primeng/splitter';
import { StepsModule } from 'primeng/steps';
import { TableModule } from 'primeng/table';
import { TabMenuModule } from 'primeng/tabmenu';
import { TabViewModule } from 'primeng/tabview';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { TimelineModule } from 'primeng/timeline';
import { ToastModule } from 'primeng/toast';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { ToolbarModule } from 'primeng/toolbar';
import { TooltipModule } from 'primeng/tooltip';
import { TreeModule } from 'primeng/tree';
import { TreeSelectModule } from 'primeng/treeselect';
import { TreeTableModule } from 'primeng/treetable';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BackgroundCloudsComponent } from './components/background-clouds/background-clouds.component';
import { FooterComponent } from './components/footer/footer.component';
import { MenuLateralCadastroComponent } from './components/menu-lateral/cadastro/menu-lateral-cadastro.component';
import { MenuLateralPermissoesComponent } from './components/menu-lateral/permissoes/menu-lateral-permissoes.component';
import { MenuLateralRankingComponent } from './components/menu-lateral/ranking/menu-lateral-ranking.component';
import { MenuPrincipalComponent } from './components/menu-principal/menu-principal.component';
import { TerminalComponent } from './components/terminal/terminal.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { ColaboradorComponent } from './pages/cadastro/colaboradores/colaboradores.component';
import { ContatosComponent } from './pages/cadastro/contato/contato.component';
import { CuponsComponent } from './pages/cadastro/cupons/cupons.component';
import { CupomDetalheComponent } from './pages/cadastro/cupons/detalhe/cupom_detalhe.component';
import { EnderecoComponent } from './pages/cadastro/enderecos/enderecos.component';
import { AreaMusicalEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/area_musical/area_musical_evento_detalhe.component';
import { MusicoDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/area_musical/musicos/detalhe/musico_detalhe_evento_detalhe.component';
import { MusicosEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/area_musical/musicos/musicos_evento_detalhe.component';
import { PlaylistDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/area_musical/playlists/detalhe/playlist_detalhe_evento_detalhe.component';
import { PlaylistsEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/area_musical/playlists/playlists_evento_detalhe.component';
import { ColaboradoresEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/colaboradores/colaboradores_evento_detalhe.component';
import { ColaboradorDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/colaboradores/detalhe/colaborador_detalhe_evento_detalhe.component';
import { ContatosEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/contato/contato_evento_detalhe.component';
import { CuponsEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/cupons/cupons_evento_detalhe.component';
import { CupomDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/cupons/detalhe/cupom_detalhe_evento_detalhe.component';
import { ListasVinculadasCuponsEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/cupons/detalhe/listas_vinculadas/listas_vinculadas_cupom_evento_detalhe.component';
import { NomesListaVinculadasCupomEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/cupons/detalhe/listas_vinculadas/nomes_lista/nomes_lista_listas_vinculadas_cupom_evento_detalhe.component';
import { EnderecoEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/endereco/endereco_evento_detalhe.component';
import { EventoDetalheComponent } from './pages/cadastro/eventos/detalhe/evento_detalhe.component';
import { ImagemDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/imagens/detalhe/imagem_detalhe_evento_detalhe.component';
import { ImagensEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/imagens/imagens_evento_detalhe.component';
import { CuponsListaEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/listas_desconto/detalhe/cupons_lista/cupons_lista_evento_detalhe.component';
import { CupomDetalheCuponsListaEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/listas_desconto/detalhe/cupons_lista/detalhe/cupom_detalhe_cupons_lista_evento_detalhe.component';
import { ListaDescontoDetalheListasDescontoEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/listas_desconto/detalhe/lista_desconto_detalhe_listas_desconto_evento_detalhe.component';
import { NomeDetalheNomesListaEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/listas_desconto/detalhe/nomes_lista/detalhe/nome_detalhe_nomes_lista_evento_detalhe.component';
import { NomesListaEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/listas_desconto/detalhe/nomes_lista/nomes_lista_evento_detalhe.component';
import { ListasDescontoEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/listas_desconto/listas_desconto_evento_detalhe.component';
import { IngressoDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/lotes_ingressos/detalhe/ingressos/detalhe/ingresso_detalhe_evento_detalhe.component';
import { IngressosEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/lotes_ingressos/detalhe/ingressos/ingressos_evento_detalhe.component';
import { LoteDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/lotes_ingressos/detalhe/lote_detalhe_evento_detalhe.component';
import { LotesIngressosEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/lotes_ingressos/lotes_ingressos_evento_detalhe.component';
import { ParceiroDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/parceiros/detalhe/parceiro_detalhe_evento_detalhe.component';
import { ParceirosEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/parceiros/parceiros_evento_detalhe.component';
import { ProdutoDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/produtos/detalhe/produto_detalhe_evento_detalhe.component';
import { ProdutosEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/produtos/produtos_evento_detalhe.component';
import { ProdutosTipoEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/produtos/tipo/produtos_tipo_evento_detalhe.component';
import { RegraDetalheEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/regras/detalhe/regra_detalhe_evento_detalhe.component';
import { RegrasEventoDetalheComponent } from './pages/cadastro/eventos/detalhe/regras/regras_evento_detalhe.component';
import { EventoComponent } from './pages/cadastro/eventos/evento.component';
import { IngressoDetalheComponent } from './pages/cadastro/lotes_ingressos/detalhe/ingressos/detalhe/ingresso_detalhe.component';
import { IngressosComponent } from './pages/cadastro/lotes_ingressos/detalhe/ingressos/ingressos.component';
import { LoteDetalheComponent } from './pages/cadastro/lotes_ingressos/detalhe/lote_detalhe.component';
import { LotesIngressosComponent } from './pages/cadastro/lotes_ingressos/lotes_ingressos.component';
import { ParceiroComponent } from './pages/cadastro/parceiros/parceiros.component';
import { ProdutoComponent } from './pages/cadastro/produtos/produtos.component';
import { RegrasComponent } from './pages/cadastro/regras/regras.component';
import { EmpresaComponent } from './pages/empresa/empresa.component';
import { GoodbyeComponent } from './pages/goodbye/goodbye.component';
import { HelloComponent } from './pages/hello/hello.component';
import { PerfilComponent } from './pages/perfil/perfil.component';
import { ColaboradoresPermissoesComponent } from './pages/permissoes/gerenciamento/colaboradores_permissoes.component';
import { ColaboradorDetalhePermissoesComponent } from './pages/permissoes/gerenciamento/detalhe/colaborador_detalhe_permissoes.component';
import { PermissoesComponent } from './pages/permissoes/permissoes.component';
import { RankingComponent } from './pages/ranking/ranking.component';
import { TipoRankingComponent } from './pages/ranking/tipo/tipo_ranking.component';
import { ColaboradorService } from './services/colaborador.service';
import { ContatoService } from './services/contato.service';
import { EmpresaService } from './services/empresa.service';
import { EnderecoService } from './services/endereco.service';
import { EventoService } from './services/evento.service';
import { ImagemService } from './services/imagem.service';
import { IngressoService } from './services/ingresso.service';
import { ParceiroService } from './services/parceiro.service';
import { ProdutoService } from './services/produto.service';
import { RegraService } from './services/regras.service';
import { UsuarioService } from './services/usuario.service';
import { PermissoesService } from './utils/permissoes.list';
import { TempoRankingComponent } from './pages/ranking/tempo/tempo_ranking.component';
import { FaturamentoComponent } from './pages/faturamento/faturamento.component';
import { GeralFaturamentoComponent } from './pages/faturamento/geral/geral_faturamento.component';
import { EventosFaturamentoComponent } from './pages/faturamento/eventos/eventos_faturamento.component';
import { ProdutosFaturamentoComponent } from './pages/faturamento/produtos/produtos_faturamento.component';
import { MenuLateralFaturamentoComponent } from './components/menu-lateral/faturamento/menu-lateral-faturamento.component';
import { TipoEventosComponent } from './pages/eventos/tipo/tipo_eventos.component';
import { EventosComponent } from './pages/eventos/eventos.component';
import { MenuLateralEventosComponent } from './components/menu-lateral/eventos/menu-lateral-eventos.component';
import { IndexComponent } from './pages/index/index.component';
import { PlanoContratadoComponent } from './pages/plano_contratado/plano_contratado.component';

@NgModule({
  declarations: [
    AppComponent,
    HelloComponent,
    GoodbyeComponent,
    MenuPrincipalComponent,
    MenuLateralCadastroComponent,
    MenuLateralPermissoesComponent,
    MenuLateralRankingComponent,
    MenuLateralFaturamentoComponent,
    MenuLateralEventosComponent,
    TerminalComponent,
    FooterComponent,
    BackgroundCloudsComponent,
    IndexComponent,
    PerfilComponent,
    EmpresaComponent,
    PlanoContratadoComponent,
    CadastroComponent,
    EventosComponent,
    TipoEventosComponent,
    PermissoesComponent,
    RankingComponent,
    TipoRankingComponent,
    TempoRankingComponent,
    GeralFaturamentoComponent,
    EventosFaturamentoComponent,
    ProdutosFaturamentoComponent,
    FaturamentoComponent,
    ColaboradorDetalhePermissoesComponent,
    ColaboradoresPermissoesComponent,
    ProdutoComponent,
    EnderecoComponent,
    ColaboradorComponent,
    RegrasComponent,
    CuponsComponent,
    CupomDetalheComponent,
    ContatosComponent,
    LotesIngressosComponent,
    LoteDetalheComponent,
    IngressosComponent,
    IngressoDetalheComponent,
    EventoComponent,
    EventoDetalheComponent,
    AreaMusicalEventoDetalheComponent,
    PlaylistDetalheEventoDetalheComponent,
    PlaylistsEventoDetalheComponent,
    MusicosEventoDetalheComponent,
    MusicoDetalheEventoDetalheComponent,
    ColaboradoresEventoDetalheComponent,
    ColaboradorDetalheEventoDetalheComponent,
    RegraDetalheEventoDetalheComponent,
    CupomDetalheEventoDetalheComponent,
    ContatosEventoDetalheComponent,
    CuponsEventoDetalheComponent,
    ListasVinculadasCuponsEventoDetalheComponent,
    ListaDescontoDetalheListasDescontoEventoDetalheComponent,
    NomesListaVinculadasCupomEventoDetalheComponent,
    NomesListaEventoDetalheComponent,
    CuponsListaEventoDetalheComponent,
    CupomDetalheCuponsListaEventoDetalheComponent,
    NomeDetalheNomesListaEventoDetalheComponent,
    EnderecoEventoDetalheComponent,
    ImagensEventoDetalheComponent,
    ImagemDetalheEventoDetalheComponent,
    ListasDescontoEventoDetalheComponent,
    LotesIngressosEventoDetalheComponent,
    LoteDetalheEventoDetalheComponent,
    IngressosEventoDetalheComponent,
    IngressoDetalheEventoDetalheComponent,
    ProdutosEventoDetalheComponent,
    ProdutoDetalheEventoDetalheComponent,
    ProdutosTipoEventoDetalheComponent,
    RegrasEventoDetalheComponent,
    ParceirosEventoDetalheComponent,
    ParceiroDetalheEventoDetalheComponent,
    ParceiroComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule, 
    ReactiveFormsModule,
    DockModule,
    ButtonModule,
    BrowserAnimationsModule,
    AutoCompleteModule,
    CalendarModule,
    CascadeSelectModule,
    CheckboxModule,
    ChipsModule,
    ColorPickerModule,
    DropdownModule,
    EditorModule,
    InputTextModule,
    RadioButtonModule,
    InputMaskModule,
    InputSwitchModule,
    InputTextareaModule,
    InputNumberModule,
    KnobModule,
    KeyFilterModule,
    ListboxModule,
    MultiSelectModule,
    PasswordModule,
    RatingModule,
    SelectButtonModule,
    SliderModule,
    TreeSelectModule,
    ToggleButtonModule,
    SplitButtonModule,
    SpeedDialModule,
    TableModule,
    ScrollerModule,
    OrderListModule, 
    OrganizationChartModule, 
    PaginatorModule,
    PickListModule,
    TreeModule,
    TreeTableModule, 
    TimelineModule,
    AccordionModule, 
    CardModule,
    DividerModule, 
    FieldsetModule, 
    PanelModule,
    SplitterModule, 
    ScrollPanelModule, 
    TabViewModule,
    ToolbarModule,
    ConfirmDialogModule, 
    DialogModule,
    DynamicDialogModule, 
    OverlayPanelModule,
    SidebarModule,
    TooltipModule,
    FileUploadModule, 
    BreadcrumbModule,
    MenuModule,
    MenubarModule, 
    MegaMenuModule, 
    PanelMenuModule, 
    StepsModule,
    TabMenuModule, 
    TieredMenuModule, 
    ChartModule,
    MessagesModule, 
    ToastModule,
    CarouselModule, 
    GalleriaModule,
    ImageModule,
    DragDropModule, 
    AvatarModule,
    BadgeModule, 
    ChipModule,
    ScrollTopModule, 
    SkeletonModule, 
    ProgressBarModule, 
    ProgressSpinnerModule, 
    FocusTrapModule, 
    RippleModule, 
    AutoFocusModule, 
    AnimateModule, 
    OverlayModule, 
     
  ],
  providers: [
    FilterService,
    MessageService, 
    ConfirmationService,
    ColaboradorService,
    EventoService,
    EmpresaService, 
    ImagemService,
    IngressoService,
    ProdutoService,
    EnderecoService,
    ContatoService,
    UsuarioService,
    RegraService,
    ParceiroService,
    PermissoesService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

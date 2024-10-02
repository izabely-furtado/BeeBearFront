import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { ProdutoEvento } from 'app/models/produto/produto_evento';
import { ProdutoService } from 'app/services/produto.service';
import { TipoProdutoEnum, TipoProdutoEnumMock } from 'app/models/enum/tipo-produto.enum';

@Component({
  selector: 'app-produtos_evento_detalhe',
  templateUrl: './produtos_evento_detalhe.component.html',
  styleUrls: ['./produtos_evento_detalhe.component.scss']
})
export class ProdutosEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  imagemDialog: boolean = false;
  lista!: ProdutoEvento[];
  item!: ProdutoEvento;
  selecteds!: ProdutoEvento[] | null;
  responsiveOptions: any[] | undefined;
  listaTipoProduto: TipoProdutoEnum[] = this.getTiposProduto();

  submitted: boolean = false;

  private yourIdEvento: string = "";
  @Input() set idEvento(id: string) { this.yourIdEvento = id; }

  constructor(private service: ProdutoService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }
  ngOnInit() {
    this.route.params.subscribe(params => {
      this.yourIdEvento = params['id'];
    });

    this.getAll();

    this.responsiveOptions = [
      {
          breakpoint: '1199px',
          numVisible: 1,
          numScroll: 1
      },
      {
          breakpoint: '991px',
          numVisible: 2,
          numScroll: 1
      },
      {
          breakpoint: '767px',
          numVisible: 1,
          numScroll: 1
      }
  ];
  }

  openNew() {
    this.submitted = false; 
    this.item = {} as ProdutoEvento;
    this.imagemDialog = true;
  }

  getAll() {
    this.service.getAllProdutosEvento(+this.yourIdEvento).subscribe(
      data => {
        this.lista = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  edit(item: ProdutoEvento) {
    this.item = { ...item };
    this.imagemDialog = true;
  }

  delete(item: ProdutoEvento) {
    this.confirmationService.confirm({
      message: 'Você tem certeza que deseja deletar ' + item.produto.nome + '?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.lista = this.lista.filter((val) => val.id !== item.id);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Deletado', life: 3000 });
      }
    });
  }

  hideDialog() {
    this.imagemDialog = false;
    this.submitted = false;
  }

  save() {
    this.submitted = true;

    if (this.item.id + ''?.trim()) {
      if (this.item.id) {
        this.getAll();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Atualizado', life: 3000 });
      } else {
        this.item.id = +GeralUtil.createId();
        this.lista.push(this.item);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Criado', life: 3000 });
      }

      this.lista = [...this.lista];
      this.imagemDialog = false;
    }
  }

  getTiposProduto(): TipoProdutoEnum[] {
    return TipoProdutoEnumMock.getLista();
  }

}

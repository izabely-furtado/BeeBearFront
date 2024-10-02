import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoOrigemEnumMock, TipoOrigemEnum } from 'app/models/enum/tipo-origem.enum';
import { ProdutoEvento } from 'app/models/produto/produto_evento';
import { ProdutoService } from 'app/services/produto.service';
import { TipoProdutoEnum, TipoProdutoEnumMock } from 'app/models/enum/tipo-produto.enum';
import { Produto } from 'app/models/produto/produto';

@Component({
  selector: 'app-produto_detalhe_evento_detalhe',
  templateUrl: './produto_detalhe_evento_detalhe.component.html',
  styleUrls: ['./produto_detalhe_evento_detalhe.component.scss']
})
export class ProdutoDetalheEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  eventoDialog: boolean = false;
  editando: boolean = false;
  item!: ProdutoEvento;
  lista!: Produto[];
  tipo!: TipoProdutoEnum;
  produto!: Produto;

  submitted: boolean = false;

  private yourIdEmpresa: number = 1;
  private yourIdProdutoEvento: string = "";
  @Input() set idProdutoEvento(id: string) { this.yourIdProdutoEvento = id; }

  constructor(private service: ProdutoService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.yourIdProdutoEvento != null) {
      this.editando = true;
      this.getItem();
      this.produto = this.item.produto;
      this.tipo = this.item.produto.tipo;
      this.changeTipoOrigem();
    }
    else {
      this.getAllProdutoEventosEmpresa(this.yourIdEmpresa);
      this.cleanItem();
    }
  }

  openNew() {
    this.submitted = false; 
    this.cleanItem();
    this.eventoDialog = true;
  }

  getItem() {
    this.service.getProdutoEventoById(+this.yourIdProdutoEvento).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllProdutoEventosEmpresa(IdEmpresa: number) {
    this.service.getAllProdutosEmpresa(IdEmpresa).subscribe(
      data => {
        this.lista = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllProdutoEventosEmpresaTipo(IdEvento: number, tipo: TipoProdutoEnum) {
    this.service.getAllProdutosEmpresaByTipo(IdEvento, tipo).subscribe(
      data => {
        this.lista = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getTiposOrigem(): TipoOrigemEnum[] {
    return TipoOrigemEnumMock.getLista();
  }

  getTiposProduto(): TipoProdutoEnum[] {
    return TipoProdutoEnumMock.getLista();
  }

  cleanItem(): void{
    this.item = {} as ProdutoEvento;
    this.item.produto = {} as Produto;
  }

  
  changeTipoOrigem(): void {
    if (this.item.origem == TipoOrigemEnum.ja_existente) {
      this.editando = false;
    }
    if (this.item.origem == TipoOrigemEnum.novo) {
      this.editando = true;
      this.item.produto = {} as Produto;
      this.item.produto.tipo = this.tipo
    }
    else {
      this.editando = false;
    }
  }

  changeTipoProduto(): void {
    this.cleanItem();
//    this.getAllProdutoEventosEmpresaTipo(this.yourIdEmpresa, this.tipo);
  }

  carregaListagem() {
    if (this.item != null && this.tipo != null && this.item.origem == TipoOrigemEnum.ja_existente) {
      this.getAllProdutoEventosEmpresaTipo(this.yourIdEmpresa, this.tipo);
    //if (!this.editando && this.lista != null && this.lista.length >= 1 && this.item != null && this.item.origem != null && this.item.produto.tipo != null && this.item.origem == TipoOrigemEnum.ja_existente) {//!this.editando && 
      return true;
    }
    else {
      return false;
    }
  }

  carregaOrigem() {
    if (this.item != null && this.tipo != null) {
      return true;
    }
    else {
      return false;
    }
  }

  changeProdutoEmpresa() {
    if (this.produto != null) {
      this.item.produto = this.produto;
      // this.cleanItem();
    }    
    // this.item.origem = TipoOrigemEnum.ja_existente;
  }

  openAlertaOrigem(): boolean {
    return this.openDetalhes() && this.item != null && this.item.origem == TipoOrigemEnum.ja_existente && this.item.id != null;
  }

  openDetalhes(): boolean{
    if (this.item != null && this.item.produto != null && this.tipo != null) {
      if (this.item.id != null) {
        return true;
      }
      if (this.item.origem == TipoOrigemEnum.ja_existente && this.produto != null && this.produto.id != null) {
        //if (this.item.id != null) {
          return true;
        // }
        // else return false;
      }
      else if (this.item.origem == TipoOrigemEnum.novo) {
        if (this.item.id == null) {
          this.cleanItem();
          this.item.origem = TipoOrigemEnum.novo
        }

        return true;
      }
      else {
        return false;
      }
    }
    return false;
    
  }

  idCreateForEvento(item: ProdutoEvento): boolean {
    if (item.origem == TipoOrigemEnum.ja_existente) {
      return false
    }
    else {
      return true
    }
  }


}

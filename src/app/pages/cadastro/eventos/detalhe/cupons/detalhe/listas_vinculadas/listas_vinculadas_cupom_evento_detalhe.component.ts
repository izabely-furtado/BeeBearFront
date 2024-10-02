import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoEventoEnum, TipoEventoEnumMock } from 'app/models/enum/tipo-evento.enum';
import { StatusEventoEnumMock } from 'app/models/enum/status-evento.enum';
import { EnderecoService } from 'app/services/endereco.service';
import { Endereco } from 'app/models/endereco/endereco';
import { Cupom } from 'app/models/desconto/cupom';
import { CupomService } from 'app/services/cupons.service';
import { TipoDescontoEnum } from 'app/models/enum/tipo-desconto.enum';
import { ListaDesconto } from 'app/models/desconto/lista_desconto';
import { ListaDescontoService } from 'app/services/lista_desconto.service';

@Component({
  selector: 'app-listas_vinculadas_cupons_evento_detalhe',
  templateUrl: './listas_vinculadas_cupom_evento_detalhe.component.html',
  styleUrls: ['./listas_vinculadas_cupom_evento_detalhe.component.scss']
})
export class ListasVinculadasCuponsEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  detalheDialog: boolean = false;
  cuponslistaDialog: boolean = false;
  nomeslistaDialog: boolean = false;
  editando: boolean = false;
  novo: boolean = false;
  item!: ListaDesconto;
  lista!: ListaDesconto[];
  listaEmpresa!: ListaDesconto[];
  selectedsPermissions!: TipoPermissaoEnum[] | null;
  selecteds!: ListaDesconto[] | null;
  submitted: boolean = false;

  private yourIdEmpresa: number = 1;
  private yourIdEvento: string = "";
  private yourIdCupom: string = "";
  @Input() set idEvento(id: string) { this.yourIdEvento = id; }
  @Input() set idCupom(id: string) { this.yourIdCupom = id; }
  

  constructor(private service: ListaDescontoService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }


  ngOnInit() {
    if (this.yourIdEvento != null) {
      this.getAllListaDescontoesEvento();
    }
  }

  openNew() {
    this.submitted = false; 
    this.item = {} as ListaDesconto;
    this.detalheDialog = true;
  }

  getItem(idListaDesconto: number) {
    this.service.getListaDescontoByIdEventoIdListaDesconto(+this.yourIdEvento, idListaDesconto).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllListaDescontoesEvento() {
    this.service.getAllListaDescontosEvento(+this.yourIdEvento).subscribe(
      data => {
        this.lista = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllListaDescontosEmpresa(IdEmpresa: number) {
    this.service.getAllListaDescontosEmpresa(IdEmpresa).subscribe(
      data => {
        this.listaEmpresa = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  deleteSelecteds() {
    this.confirmationService.confirm({
      message: 'Você tem certeza que deseja deletar selecionados?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.lista = this.lista.filter((val) => !this.selecteds?.includes(val));
        this.selecteds = null;
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item(ns) Deletado(s)', life: 3000 });
      }
    });
  }

  editNomes(item: ListaDesconto) {
    this.item = { ...item };
    this.nomeslistaDialog = true;
  }

  edit(item: ListaDesconto) {
    this.item = { ...item };
    this.detalheDialog = true;
  }

  editCupons(item: ListaDesconto) {
    this.item = { ...item };
    this.cuponslistaDialog = true;
  }

  delete(item: ListaDesconto) {
    this.confirmationService.confirm({
      message: 'Você tem certeza que deseja deletar ' + item.id + '?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.lista = this.lista.filter((val) => val.id !== item.id);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Deletado', life: 3000 });
      }
    });
  }

  hideDialog() {
    this.nomeslistaDialog = false;
    this.cuponslistaDialog = false;
    this.detalheDialog = false;
    this.submitted = false;
  }

  save() {
    this.submitted = true;

    if ((this.item.id+'')?.trim()) {
      if (this.item.id) {
        this.getAllListaDescontoesEvento();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Atualizado', life: 3000 });
      } else {
        this.item.id = +GeralUtil.createId();
        this.lista.push(this.item);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Criado', life: 3000 });
      }

      this.lista = [...this.lista];
      this.nomeslistaDialog = false;
    }
  }

  formatDate(data: Date): string {
    return GeralUtil.formatDate(data);
  }

}

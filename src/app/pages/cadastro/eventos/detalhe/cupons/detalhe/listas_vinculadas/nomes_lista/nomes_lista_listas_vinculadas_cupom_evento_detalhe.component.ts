import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { NomeLista } from 'app/models/desconto/nome_lista';
import { NomeListaService } from 'app/services/nome_lista.service';

@Component({
  selector: 'app-nomes_lista_listas_vinculadas_cupom_evento_detalhe',
  templateUrl: './nomes_lista_listas_vinculadas_cupom_evento_detalhe.component.html',
  styleUrls: ['./nomes_lista_listas_vinculadas_cupom_evento_detalhe.component.scss']
})
export class NomesListaVinculadasCupomEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  listasVinculadasDialog: boolean = false;
  editando: boolean = false;
  novo: boolean = false;
  item!: NomeLista;
  lista!: NomeLista[];
  listaEmpresa!: NomeLista[];
  selectedsPermissions!: TipoPermissaoEnum[] | null;
  selecteds!: NomeLista[] | null;
  submitted: boolean = false;

  private yourIdEmpresa: number = 1;
  private yourIdEvento: string = "";
  @Input() set idEvento(id: string) { this.yourIdEvento = id; }

  constructor(private service: NomeListaService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.yourIdEvento != null) {
      this.getAllNomeListaesEvento();
    }
  }

  openNew() {
    this.submitted = false; 
    this.item = {} as NomeLista;
    this.listasVinculadasDialog = true;
  }

  getItem(idNomeLista: number) {
    this.service.getNomeListaByIdEventoIdNomeLista(+this.yourIdEvento, idNomeLista).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllNomeListaesEvento() {
    this.service.getAllNomeListasEvento(+this.yourIdEvento).subscribe(
      data => {
        this.lista = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllNomeListasEmpresa(IdEmpresa: number) {
    this.service.getAllNomeListasEmpresa(IdEmpresa).subscribe(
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

  edit(item: NomeLista) {
    this.item = { ...item };
    this.listasVinculadasDialog = true;
  }

  delete(item: NomeLista) {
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
    this.listasVinculadasDialog = false;
    this.submitted = false;
  }

  save() {
    this.submitted = true;

    if ((this.item.id+'')?.trim()) {
      if (this.item.id) {
        this.getAllNomeListaesEvento();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Atualizado', life: 3000 });
      } else {
        this.item.id = +GeralUtil.createId();
        this.lista.push(this.item);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Criado', life: 3000 });
      }

      this.lista = [...this.lista];
      this.listasVinculadasDialog = false;
    }
  }
  
  formatDate(data: Date): string {
    return GeralUtil.formatDate(data);
  }

}

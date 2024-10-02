import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { Parceiro } from 'app/models/empresa/parceiro';
import { ParceiroService } from 'app/services/parceiro.service';

@Component({
  selector: 'app-parceiros_evento_detalhe',
  templateUrl: './parceiros_evento_detalhe.component.html',
  styleUrls: ['./parceiros_evento_detalhe.component.scss']
})
export class ParceirosEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  parceiroDialog: boolean = false;
  lista!: Parceiro[];
  listaEmpresa!: Parceiro[];
  item!: Parceiro;
  selecteds!: Parceiro[] | null;

  submitted: boolean = false;

  editando: boolean = false;

  permissoes: TipoPermissaoEnum[] = TipoPermissaoEnumMock.getMockArray();

  private yourIdEmpresa: number = 1;
  private yourIdEvento: string = "";
  @Input() set idEvento(id: string) { this.yourIdEvento = id; }

  constructor(private service: ParceiroService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.yourIdEvento != null) {
      this.getAllParceiroesEvento();
    }
  }

  openNew() {
    this.submitted = false; 
    this.item = {} as Parceiro;
    this.parceiroDialog = true;
  }

  getItem(idParceiro: number) {
    this.service.getParceiroByIdEventoId(+this.yourIdEvento, idParceiro).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllParceiroesEvento() {
    this.service.getAllParceirosByIdEvento(+this.yourIdEvento).subscribe(
      data => {
        this.lista = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllParceiroesEmpresa(IdEmpresa: number) {
    this.service.getAllParceirosByIdEmpresa(IdEmpresa).subscribe(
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

  edit(item: Parceiro) {
    this.item = { ...item };
    this.parceiroDialog = true;
  }

  delete(item: Evento) {
    this.confirmationService.confirm({
      message: 'Você tem certeza que deseja deletar ' + item.nome + '?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.lista = this.lista.filter((val) => val.id !== item.id);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Deletado', life: 3000 });
      }
    });
  }

  hideDialog() {
    this.parceiroDialog = false;
    this.submitted = false;
  }

  save() {
    this.submitted = true;

    if (this.item.id?.trim()) {
      if (this.item.id) {
        this.getAllParceiroesEvento();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Atualizado', life: 3000 });
      } else {
        this.item.id = GeralUtil.createId();
        this.lista.push(this.item);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Criado', life: 3000 });
      }

      this.lista = [...this.lista];
      this.parceiroDialog = false;
    }
  }



}

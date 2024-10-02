import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoEventoEnum, TipoEventoEnumMock } from 'app/models/enum/tipo-evento.enum';
import { StatusEventoEnumMock } from 'app/models/enum/status-evento.enum';
import { TipoOrigemEnum, TipoOrigemEnumMock } from 'app/models/enum/tipo-origem.enum';
import { MockRandom } from 'app/utils/mock-random';
import { Colaborador } from 'app/models/colaborador/colaborador';
import { ColaboradorService } from 'app/services/colaborador.service';

@Component({
  selector: 'app-colaboradores_permissoes',
  templateUrl: './colaboradores_permissoes.component.html',
  styleUrls: ['./colaboradores_permissoes.component.scss']
})
export class ColaboradoresPermissoesComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  colaboradorDialog: boolean = false;
  lista!: Colaborador[];
  listaEmpresa!: Colaborador[];
  item!: Colaborador;
  selecteds!: Colaborador[] | null;

  submitted: boolean = false;

  editando: boolean = false;

  permissoes: TipoPermissaoEnum[] = TipoPermissaoEnumMock.getMockArray();

  private yourIdEmpresa: number = 1;
  private yourIdTipo: string = "";
  @Input() set idTipo(id: string) { this.yourIdTipo = id; }

  constructor(private service: ColaboradorService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.yourIdTipo = params['id'];
    });

    if (this.yourIdTipo != null) {
      this.getAllColaboradoresEvento();
    }
    this.items = [{ label: 'Permissões', url: './permissoes', target: '_self'}, { label: this.yourIdTipo }];

    this.home = { icon: 'pi pi-home', routerLink: '/' };

    
  }

  openNew() {
    this.submitted = false; 
    this.item = {} as Colaborador;
    this.colaboradorDialog = true;
  }

  getItem(idColaborador: number) {
    this.service.getColaboradorByIdEventoId(+this.yourIdTipo, idColaborador).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllColaboradoresEvento() {
    this.service.getAllColaboradorsByIdEvento(+this.yourIdTipo).subscribe(
      data => {
        this.lista = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllColaboradoresEmpresa(IdEmpresa: number) {
    this.service.getAllColaboradorsByIdEmpresa(IdEmpresa).subscribe(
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

  edit(item: Colaborador) {
    this.item = { ...item };
    this.colaboradorDialog = true;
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
    this.colaboradorDialog = false;
    this.submitted = false;
  }

  save() {
    this.submitted = true;

    if (this.item.id?.trim()) {
      if (this.item.id) {
        this.getAllColaboradoresEvento();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Atualizado', life: 3000 });
      } else {
        this.item.id = GeralUtil.createId();
        this.lista.push(this.item);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Criado', life: 3000 });
      }

      this.lista = [...this.lista];
      this.colaboradorDialog = false;
    }
  }

  getHeader(): string {
    return "Gerenciamento de Permissôes - Tipo: " +  this.yourIdTipo;
  }



}

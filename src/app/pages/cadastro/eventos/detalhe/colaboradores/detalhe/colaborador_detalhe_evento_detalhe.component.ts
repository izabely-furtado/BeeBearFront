import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoOrigemEnumMock, TipoOrigemEnum } from 'app/models/enum/tipo-origem.enum';
import { MockRandom } from 'app/utils/mock-random';
import { Colaborador } from 'app/models/colaborador/colaborador';
import { ColaboradorService } from 'app/services/colaborador.service';
import { Contato } from 'app/models/colaborador/contato';
import { Usuario } from 'app/models/usuario/usuario';

@Component({
  selector: 'app-colaborador_detalhe_evento_detalhe',
  templateUrl: './colaborador_detalhe_evento_detalhe.component.html',
  styleUrls: ['./colaborador_detalhe_evento_detalhe.component.scss']
})
export class ColaboradorDetalheEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  eventoDialog: boolean = false;
  editando: boolean = false;
  item!: Colaborador;
  lista!: Colaborador[];
  listaPermissoes!: TipoPermissaoEnum[];
  selectedsPermissions!: TipoPermissaoEnum[] | null;

  submitted: boolean = false;

  private yourIdEmpresa: number = 1;
  private yourIdColaborador: string = "";
  @Input() set idColaborador(id: string) { this.yourIdColaborador = id; }

  constructor(private service: ColaboradorService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.yourIdColaborador != null) {
      this.editando = true;
      this.getItem();
    }
    else {
      this.getAllColaboradorsEmpresa(this.yourIdEmpresa);
    }
    this.getAllPermissions();
  }

  openNew() {
    this.submitted = false; 
    this.cleanItem();
    this.eventoDialog = true;
  }

  getItem() {
    this.service.getColaboradorById(+this.yourIdColaborador).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllPermissions() : void {
    this.listaPermissoes = TipoPermissaoEnumMock.getMockArray();
  }

  getAllColaboradorsEmpresa(IdEmpresa: number) {
    this.service.getAllColaboradorsByIdEmpresa(IdEmpresa).subscribe(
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

  changeColaboradorEmpresa() {
    if (this.item == null) {
      this.cleanItem();
    }    
    this.item.origem = TipoOrigemEnum.ja_existente;
  }

  cleanItem(): void{
    this.item = {} as Colaborador;
    this.item.usuario = {} as Usuario;
    this.item.usuario.contato = {} as Contato;
  }


}

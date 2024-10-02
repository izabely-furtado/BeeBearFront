import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoOrigemEnumMock, TipoOrigemEnum } from 'app/models/enum/tipo-origem.enum';
import { MockRandom } from 'app/utils/mock-random';
import { Regra } from 'app/models/regra';
import { RegraService } from 'app/services/regras.service';

@Component({
  selector: 'app-regra_detalhe_evento_detalhe',
  templateUrl: './regra_detalhe_evento_detalhe.component.html',
  styleUrls: ['./regra_detalhe_evento_detalhe.component.scss']
})
export class RegraDetalheEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  eventoDialog: boolean = false;
  editando: boolean = false;
  item!: Regra;
  lista!: Regra[];
  listaPermissoes!: TipoPermissaoEnum[];
  selectedsPermissions!: TipoPermissaoEnum[] | null;

  submitted: boolean = false;

  private yourIdEmpresa: number = 1;
  private yourIdRegra: string = "";
  @Input() set idRegra(id: string) { this.yourIdRegra = id; }

  constructor(private service: RegraService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.yourIdRegra != null) {
      this.editando = true;
      this.getItem();
    }
    else {
      this.cleanItem();
      this.getAllRegrasEmpresa(this.yourIdEmpresa);
    }
    this.getAllPermissions();
  }

  openNew() {
    this.submitted = false; 
    this.cleanItem();
    this.eventoDialog = true;
  }

  getItem() {
    this.service.getRegraById(+this.yourIdRegra).subscribe(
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

  getAllRegrasEmpresa(IdEmpresa: number) {
    this.service.getAllRegrasEmpresa(IdEmpresa).subscribe(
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

  changeTipoOrigem(): void {
    if (this.item.origem == TipoOrigemEnum.ja_existente) {
      this.getAllRegrasEmpresa(this.yourIdEmpresa);
      this.editando = false;
    }
    if (this.item.origem == TipoOrigemEnum.novo) {
      this.editando = true;
    }
    else {
      this.editando = false;
    }
  }

  carregaListagem() {
    if (!this.editando && this.lista != null && this.lista.length >= 1 && this.item.origem != null) {
      return true;
    }
    else {
      return false;
    }
  }
  changeRegraEmpresa() {
    if (this.item == null) {
      this.cleanItem();
    }    
    this.item.origem = TipoOrigemEnum.ja_existente;
  }

  openDetalhes(): boolean{
    if (this.item.origem == TipoOrigemEnum.ja_existente) {
        if (this.item.id != null) {
          return true;
        }
        else return false;
    }
    else if (this.item.origem == TipoOrigemEnum.novo) {
      this.cleanItem();
      this.item.origem = TipoOrigemEnum.novo
      return true;
    }
    else {
      return false;
    }
  }

  cleanItem(): void{
    this.item = {} as Regra;
  }


}

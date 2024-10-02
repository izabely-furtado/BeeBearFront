import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoOrigemEnumMock, TipoOrigemEnum } from 'app/models/enum/tipo-origem.enum';
import { Parceiro } from 'app/models/empresa/parceiro';
import { ParceiroService } from 'app/services/parceiro.service';
import { AreaAtuacaoEnum, AreaAtuacaoEnumMock } from 'app/models/enum/area-atuacao.enum';
import { TipoPessoaEnum, TipoPessoaEnumMock } from 'app/models/enum/tipo-pessoa.enum';
import { Colaborador } from 'app/models/colaborador/colaborador';
import { Usuario } from 'app/models/usuario/usuario';
import { Contato } from 'app/models/colaborador/contato';

@Component({
  selector: 'app-parceiro_detalhe_evento_detalhe',
  templateUrl: './parceiro_detalhe_evento_detalhe.component.html',
  styleUrls: ['./parceiro_detalhe_evento_detalhe.component.scss']
})
export class ParceiroDetalheEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  eventoDialog: boolean = false;
  editando: boolean = false;
  item!: Parceiro;
  lista!: Parceiro[];
  listaPermissoes!: TipoPermissaoEnum[];
  selectedsPermissions!: TipoPermissaoEnum[] | null;

  submitted: boolean = false;

  
  tipos_pessoas: TipoPessoaEnum[] = TipoPessoaEnumMock.getMockArray();
  areas_atuacao: AreaAtuacaoEnum[] = AreaAtuacaoEnumMock.getMockArray();

  private yourIdEmpresa: number = 1;
  private yourIdParceiro: string = "";
  @Input() set idParceiro(id: string) { this.yourIdParceiro = id; }

  constructor(private service: ParceiroService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.yourIdParceiro != null) {
      this.editando = true;
      this.getItem();
    }
    else {
      this.getAllParceirosEmpresa(this.yourIdEmpresa);
    }
    this.getAllPermissions();
  }

  openNew() {
    this.submitted = false; 
    this.cleanItem();
    this.eventoDialog = true;
  }

  getItem() {
    this.service.getParceiroById(+this.yourIdParceiro).subscribe(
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

  getAllParceirosEmpresa(IdEmpresa: number) {
    this.service.getAllParceirosByIdEmpresa(IdEmpresa).subscribe(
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

  changeParceiroEmpresa() {
    if (this.item == null) {
      this.cleanItem();
    }    
  }

  cleanItem(): void{
    this.item = {} as Parceiro;
    this.item.colaborador = {} as Colaborador
    this.item.colaborador.usuario = {} as Usuario
    this.item.colaborador.usuario.contato = {} as Contato
  }


}

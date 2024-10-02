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
import { TipoOrigemEnumMock, TipoOrigemEnum } from 'app/models/enum/tipo-origem.enum';
import { MockRandom } from 'app/utils/mock-random';

@Component({
  selector: 'app-endereco_evento_detalhe',
  templateUrl: './endereco_evento_detalhe.component.html',
  styleUrls: ['./endereco_evento_detalhe.component.scss']
})
export class EnderecoEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  eventoDialog: boolean = false;
  lista!: Endereco[];
  item!: Endereco;
  selecteds!: Endereco[] | null;

  submitted: boolean = false;

  editando: boolean = false;

  permissoes: TipoPermissaoEnum[] = TipoPermissaoEnumMock.getMockArray();

  private yourIdEmpresa: number = 1;
  private yourIdEvento: string = "";
  @Input() set idEvento(id: string) { this.yourIdEvento = id; }

  constructor(private service: EnderecoService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.yourIdEvento = params['id'];
    });

    //simulando existir ou não existir já cadastrado, depois isso terá q entrar no error ->
    if (MockRandom.getBoolean()) {
          this.getItem();
          this.changeTipoOrigem();
    }
    else {
      this.cleanItem();
    }
  }

  openNew() {
    this.submitted = false; 
    this.cleanItem();
    this.eventoDialog = true;
  }

  getItem() {
    this.service.getEnderecoByIdEvento(+this.yourIdEvento).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllEnderecosEmpresa(IdEmpresa: number) {
    this.service.getAllEnderecosEmpresa(IdEmpresa).subscribe(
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
      this.getAllEnderecosEmpresa(this.yourIdEmpresa);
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
  changeEnderecoEmpresa() {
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
    this.item = {} as Endereco;
  }

  openAlertaOrigem(): boolean {
    return this.openDetalhes() && this.item != null && this.item.origem == TipoOrigemEnum.ja_existente;
  }



}

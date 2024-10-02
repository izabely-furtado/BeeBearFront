import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoOrigemEnumMock, TipoOrigemEnum } from 'app/models/enum/tipo-origem.enum';
import { MockRandom } from 'app/utils/mock-random';
import { Contato } from 'app/models/colaborador/contato';
import { Usuario } from 'app/models/usuario/usuario';
import { ListaDesconto } from 'app/models/desconto/lista_desconto';
import { ListaDescontoService } from 'app/services/lista_desconto.service';

@Component({
  selector: 'app-lista_desconto_detalhe_listas_desconto_evento_detalhe',
  templateUrl: './lista_desconto_detalhe_listas_desconto_evento_detalhe.component.html',
  styleUrls: ['./lista_desconto_detalhe_listas_desconto_evento_detalhe.component.scss']
})
export class ListaDescontoDetalheListasDescontoEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  cuponslistaDialog: boolean = false;
  nomeslistaDialog: boolean = false;
  editando: boolean = false;
  item!: ListaDesconto;
  lista!: ListaDesconto[];
  listaPermissoes!: TipoPermissaoEnum[];
  selectedsPermissions!: TipoPermissaoEnum[] | null;

  submitted: boolean = false;

  private yourIdEmpresa: number = 1;
  private yourIdListaDesconto: string = "";
  @Input() set idEventoListaDesconto(id: string) { this.yourIdListaDesconto = id; }

  constructor(private service: ListaDescontoService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.yourIdListaDesconto != null) {
      this.editando = true;
      this.getItem();
    }
    else {
    
    }
    
  }

  getItem() {
    this.service.getListaDescontoById(+this.yourIdListaDesconto).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  
  cleanItem(): void{
    this.item = {} as ListaDesconto;
    this.item.usuario_responsavel = {} as Usuario;
  }

  editNomes(item: ListaDesconto) {
    this.item = { ...item };
    this.nomeslistaDialog = true;
  }

  editCupons(item: ListaDesconto) {
    this.item = { ...item };
    this.cuponslistaDialog = true;
  }

  


}

import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoEventoEnum, TipoEventoEnumMock } from 'app/models/enum/tipo-evento.enum';
import { StatusEventoEnumMock } from 'app/models/enum/status-evento.enum';

@Component({
  selector: 'app-evento_detalhe',
  templateUrl: './evento_detalhe.component.html',
  styleUrls: ['./evento_detalhe.component.scss']
})
export class EventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  //controle de dialogs
  areaMusicalEventoDialog: boolean = false;
  colaboradoresEventoDialog: boolean = false;
  contatosEventoDialog: boolean = false;
  cuponsEventoDialog: boolean = false;
  enderecoEventoDialog: boolean = false;
  fotosEventoDialog: boolean = false;
  listaDescontoEventoDialog: boolean = false;
  lotesIngressosEventoDialog: boolean = false;
  produtosEventoDialog: boolean = false;
  regrasEventoDialog: boolean = false;
  parceirosEventoDialog: boolean = false;


  item!: Evento;
  selecteds!: Evento[] | null;

  submitted: boolean = false;

  permissoes: TipoPermissaoEnum[] = TipoPermissaoEnumMock.getMockArray();

  private yourId: string = "";
  @Input() set id(id: string) { this.yourId = id; }

  constructor(private service: EventoService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.yourId = params['id'];
    });

    this.items = [{ label: 'Cadastro', url: './cadastro', target: '_self'}, 
                  { label: 'Evento', url: './cadastro/eventos', target: '_self'}, { label: 'Detalhe' }];

    this.home = { icon: 'pi pi-home', routerLink: '/' };

    this.getItem();
  }

  openNew() {
    this.submitted = false; 
    this.item = {} as Evento;
    this.enderecoEventoDialog = true;
  }

  getItem() {
    this.service.getEventoById(+this.yourId).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getFaixasEtarias(): string[] {
    return ['+18', '+16', '+14', '+12', 'L'];
  }

  getTiposEvento(): TipoEventoEnum[] {
    return TipoEventoEnumMock.getLista();
  }

  minDateInicio(): Date {
    return new Date();
  }

  minDateFim(): Date {
    if (this.item.data_inicio) {
      return this.item.data_inicio;
    }
    else {
      return new Date();
    }
  }

  hideDialog() {
    this.enderecoEventoDialog = false;
    this.submitted = false;
  }

  
  save() {
    this.submitted = true;

    if (this.item.nome?.trim()) {
      if (this.item.id) {
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Atualizado', life: 3000 });
      } else {
        this.item.id = GeralUtil.createId();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Criado', life: 3000 });
      }

      this.enderecoEventoDialog = false;
    }
  }

  
  //processos de salvar aqui
  saveContatos() {
    this.submitted = true;

    if (this.item.nome?.trim()) {
      if (this.item.id) {
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Atualizado', life: 3000 });
      } else {
        this.item.id = GeralUtil.createId();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Criado', life: 3000 });
      }
      this.contatosEventoDialog = false;
    }
  }

  saveEndereco() {
    this.submitted = true;

    if (this.item.nome?.trim()) {
      if (this.item.id) {
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Atualizado', life: 3000 });
      } else {
        this.item.id = GeralUtil.createId();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Criado', life: 3000 });
      }
      this.enderecoEventoDialog = false;
    }
  }

  //fechando dialogs aqui
  hideDialogEndereco() {
    this.enderecoEventoDialog = false;
  }

  hideDialogContatos() {
    this.contatosEventoDialog = false;
  }

  hideDialogCupons() {
    this.cuponsEventoDialog = false;
  }

  hideDialogListaDesconto() {
    this.listaDescontoEventoDialog = false;
  }

  hideDialogImagens() {
    this.fotosEventoDialog = false;
  }

  hideDialogColaboradores() {
    this.colaboradoresEventoDialog = false;
  }

  hideDialogParceiros() {
    this.parceirosEventoDialog = false;
  }

  hideDialogProdutos() {
    this.produtosEventoDialog = false;
  }

  hideDialogRegras() {
    this.regrasEventoDialog = false;
  }

  hideDialogAreaMusical() {
    this.areaMusicalEventoDialog = false;
  }

  hideDialogLotesIngressos() {
    this.lotesIngressosEventoDialog = false;
  }

  //abrindo dialogs aqui
  openDialogEndereco() {
    this.enderecoEventoDialog = true;
  }

  openDialogContatos() {
    this.contatosEventoDialog = true;
  }

  openDialogCupons() {
    this.cuponsEventoDialog = true;
  }

  openDialogListaDesconto() {
    this.listaDescontoEventoDialog = true;
  }

  openDialogImagens() {
    this.fotosEventoDialog = true;
  }

  openDialogColaboradores() {
    this.colaboradoresEventoDialog = true;
  }

  openDialogParceiros() {
    this.parceirosEventoDialog = true;
  }

  openDialogProdutos() {
    this.produtosEventoDialog = true;
  }

  openDialogRegras() {
    this.regrasEventoDialog = true;
  }

  openDialogAreaMusical() {
    this.areaMusicalEventoDialog = true;
  }

  openDialogLotesIngressos() {
    this.lotesIngressosEventoDialog = true;
  }
}

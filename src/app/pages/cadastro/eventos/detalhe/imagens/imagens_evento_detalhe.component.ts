import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoEventoEnum, TipoEventoEnumMock } from 'app/models/enum/tipo-evento.enum';
import { StatusEventoEnumMock } from 'app/models/enum/status-evento.enum';
import { ImagemService } from 'app/services/imagem.service';
import { Imagem } from 'app/models/imagem';

@Component({
  selector: 'app-imagens_evento_detalhe',
  templateUrl: './imagens_evento_detalhe.component.html',
  styleUrls: ['./imagens_evento_detalhe.component.scss']
})
export class ImagensEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  imagemDialog: boolean = false;
  lista!: Imagem[];
  item!: Imagem;
  selecteds!: Imagem[] | null;
  responsiveOptions: any[] | undefined;

  submitted: boolean = false;

  permissoes: TipoPermissaoEnum[] = TipoPermissaoEnumMock.getMockArray();

  private yourIdEvento: string = "";
  @Input() set idEvento(id: string) { this.yourIdEvento = id; }

  constructor(private service: ImagemService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.yourIdEvento = params['id'];
    });

    this.getAll();

    this.responsiveOptions = [
      {
          breakpoint: '1199px',
          numVisible: 1,
          numScroll: 1
      },
      {
          breakpoint: '991px',
          numVisible: 2,
          numScroll: 1
      },
      {
          breakpoint: '767px',
          numVisible: 1,
          numScroll: 1
      }
  ];
  }

  openNew() {
    this.submitted = false; 
    this.item = {} as Imagem;
    this.imagemDialog = true;
  }

  getAll() {
    this.service.getAllImagemsEvento(+this.yourIdEvento).subscribe(
      data => {
        this.lista = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  edit(item: Imagem) {
    this.item = { ...item };
    this.imagemDialog = true;
  }

  delete(item: Imagem) {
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
    this.imagemDialog = false;
    this.submitted = false;
  }

  save() {
    this.submitted = true;

    if (this.item.id + ''?.trim()) {
      if (this.item.id) {
        this.getAll();
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Atualizado', life: 3000 });
      } else {
        this.item.id = +GeralUtil.createId();
        this.lista.push(this.item);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Criado', life: 3000 });
      }

      this.lista = [...this.lista];
      this.imagemDialog = false;
    }
  }



}

import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoOrigemEnumMock, TipoOrigemEnum } from 'app/models/enum/tipo-origem.enum';
import { MockRandom } from 'app/utils/mock-random';
import { Imagem } from 'app/models/imagem';
import { ImagemService } from 'app/services/imagem.service';

@Component({
  selector: 'app-imagem_detalhe_evento_detalhe',
  templateUrl: './imagem_detalhe_evento_detalhe.component.html',
  styleUrls: ['./imagem_detalhe_evento_detalhe.component.scss']
})
export class ImagemDetalheEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  eventoDialog: boolean = false;
  editando: boolean = false;
  item!: Imagem;
  lista!: Imagem[];
  listaPermissoes!: TipoPermissaoEnum[];
  selectedsPermissions!: TipoPermissaoEnum[] | null;

  submitted: boolean = false;

  private yourIdEmpresa: number = 1;
  private yourIdImagem: string = "";
  @Input() set idImagem(id: string) { this.yourIdImagem = id; }

  constructor(private service: ImagemService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.yourIdImagem != null) {
      this.editando = true;
      this.getItem();
    }
    else {
      this.getAllImagemsEmpresa(this.yourIdEmpresa);
    }
    this.getAllPermissions();
  }

  openNew() {
    this.submitted = false; 
    this.cleanItem();
    this.eventoDialog = true;
  }

  getItem() {
    this.service.getImagemById(+this.yourIdImagem).subscribe(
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

  getAllImagemsEmpresa(IdEvento: number) {
    this.service.getAllImagemsEvento(IdEvento).subscribe(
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

  changeImagemEmpresa() {
    if (this.item == null) {
      this.cleanItem();
    }    
  }

  cleanItem(): void{
    this.item = {} as Imagem;
  }


}

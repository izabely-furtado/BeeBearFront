import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoOrigemEnum, TipoOrigemEnumMock } from 'app/models/enum/tipo-origem.enum';
import { Musico } from 'app/models/musica/musico';
import { MusicoService } from 'app/services/musico.service';
import { Colaborador } from 'app/models/colaborador/colaborador';
import { Usuario } from 'app/models/usuario/usuario';
import { Contato } from 'app/models/colaborador/contato';

@Component({
  selector: 'app-musico_detalhe_evento_detalhe',
  templateUrl: './musico_detalhe_evento_detalhe.component.html',
  styleUrls: ['./musico_detalhe_evento_detalhe.component.scss']
})
export class MusicoDetalheEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  eventoDialog: boolean = false;
  editando: boolean = false;
  item!: Musico;
  lista!: Musico[];

  submitted: boolean = false;

  private yourIdEmpresa: number = 1;
  private yourIdMusico: string = "";
  @Input() set idMusico(id: string) { this.yourIdMusico = id; }

  constructor(private service: MusicoService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    this.getAllMusicosEmpresa(this.yourIdEmpresa);
    console.log(this.lista)
    if (this.yourIdMusico != null) {
      this.editando = true;
      this.getItem();
    }
    else {
      this.getAllMusicosEmpresa(this.yourIdEmpresa);
      this.cleanItem();
    }
  }

  openNew() {
    this.submitted = false; 
    this.cleanItem();
    this.eventoDialog = true;
  }

  getItem() {
    this.service.getMusicoById(+this.yourIdMusico).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllMusicosEmpresa(IdEmpresa: number) {
    this.service.getAllMusicoEmpresa(IdEmpresa).subscribe(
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

  cleanItem(): void{
    this.item = {} as Musico;
    this.item.colaborador = {} as Colaborador;
    this.item.colaborador.usuario = {} as Usuario;
    this.item.colaborador.usuario.contato = {} as Contato;
    this.item.playlists = []
  }

  
  changeMusicoEmpresa() {
    if (this.item == null) {
      this.cleanItem();
    } 
  }

  openAlertaOrigem(): boolean {
    return this.openDetalhes() ;
  }

  openDetalhes(): boolean{
    if (this.item != null && this.item.id != null) {
      return true
    }
    else {
      return false;
    }
    
  }


}

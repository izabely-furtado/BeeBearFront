import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { Playlist } from 'app/models/musica/playlist';
import { PlaylistService } from 'app/services/playlist.service';

@Component({
  selector: 'app-playlists_evento_detalhe',
  templateUrl: './playlists_evento_detalhe.component.html',
  styleUrls: ['./playlists_evento_detalhe.component.scss']
})
export class PlaylistsEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  imagemDialog: boolean = false;
  lista!: Playlist[];
  item!: Playlist;
  selecteds!: Playlist[] | null;
  responsiveOptions: any[] | undefined;

  submitted: boolean = false;

  private yourIdEvento: string = "";
  @Input() set idEvento(id: string) { this.yourIdEvento = id; }
  
  constructor(private service: PlaylistService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }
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
    this.item = {} as Playlist;
    this.imagemDialog = true;
  }

  getAll() {
    this.service.getAllPlaylistEvento(+this.yourIdEvento).subscribe(
      data => {
        this.lista = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  edit(item: Playlist) {
    this.item = { ...item };
    this.imagemDialog = true;
  }

  delete(item: Playlist) {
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

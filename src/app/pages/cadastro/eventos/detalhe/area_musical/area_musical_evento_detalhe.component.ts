import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { TipoProdutoEnum, TipoProdutoEnumMock } from 'app/models/enum/tipo-produto.enum';
import { ProdutoService } from 'app/services/produto.service';
import { AreaMusical } from 'app/models/musica/area-musical';
import { AreaMusicalService } from 'app/services/area_musical.service';

@Component({
  selector: 'app-area_musical_evento_detalhe',
  templateUrl: './area_musical_evento_detalhe.component.html',
  styleUrls: ['./area_musical_evento_detalhe.component.scss']
})
export class AreaMusicalEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  imagemDialog: boolean = false;
  item!: AreaMusical;
  
  submitted: boolean = false;

  private yourIdEvento: string = "";
  @Input() set idEvento(id: string) { this.yourIdEvento = id; }

  constructor(private service: AreaMusicalService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }
  ngOnInit() {
    this.route.params.subscribe(params => {
      this.yourIdEvento = params['id'];
      this.getItem();
    });

    
  }

  openNew() {
    this.submitted = false; 
    this.item = {} as AreaMusical;
    this.imagemDialog = true;
  }

  edit(item: AreaMusical) {
    this.item = { ...item };
    this.imagemDialog = true;
  }

  hideDialog() {
    this.imagemDialog = false;
    this.submitted = false;
  }

  getItem() {
    this.service.getAreaMusicalById(+this.yourIdEvento).subscribe(
      data => {
        this.item = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

}

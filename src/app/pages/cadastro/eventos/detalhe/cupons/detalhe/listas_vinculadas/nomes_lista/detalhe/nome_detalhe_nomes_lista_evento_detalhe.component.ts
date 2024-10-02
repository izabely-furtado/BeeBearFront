import { Component, Input } from '@angular/core';
import { Evento } from 'app/models/evento/evento';
import { TipoPermissaoEnum, TipoPermissaoEnumMock } from 'app/models/enum/tipo-permissao.enum';
import { EventoService } from 'app/services/evento.service';
import { GeralUtil } from 'app/utils/geral.util';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { Desconto } from 'app/models/desconto/desconto';
import { TipoDescontoEnum, TipoDescontoEnumMock } from 'app/models/enum/tipo-desconto.enum';
import { NomeLista } from 'app/models/desconto/nome_lista';
import { NomeListaService } from 'app/services/nome_lista.service';
import { Usuario } from 'app/models/usuario/usuario';
import { TipoOrigemPerfilEnum, TipoOrigemPerfilEnumMock } from 'app/models/enum/tipo-origem-perfil.enum';
import { UsuarioService } from 'app/services/usuario.service';

@Component({
  selector: 'app-nome_detalhe_nomes_lista_evento_detalhe',
  templateUrl: './nome_detalhe_nomes_lista_evento_detalhe.component.html',
  styleUrls: ['./nome_detalhe_nomes_lista_evento_detalhe.component.scss']
})
export class NomeDetalheNomesListaEventoDetalheComponent {
  items: MenuItem[] | undefined;
  home: MenuItem | undefined;

  editando: boolean = false;
  novo: boolean = false;
  item!: NomeLista;
  itemUsuario!: Usuario;
  listaUsuario!: Usuario[];
  
  submitted: boolean = false;

  private yourIdEmpresa: number = 1;
  private yourIdNomeLista: string = "";
  private yourIdEvento: number = 1;
  @Input() set idNomeLista(id: string) { this.yourIdNomeLista = id; }

  constructor(private service: NomeListaService, private serviceUsuario: UsuarioService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.yourIdNomeLista != null) {
      this.getItem();
      this.novo = false;
    }
    else {
      this.novo = true;
      this.cleanItem();
    }
    this.getAllUsuarios();
  }

  getItem() {
    this.service.getNomeListaById(+this.yourIdNomeLista).subscribe(
      data => {
        this.item = data
        this.item.origem = TipoOrigemPerfilEnum.novo;
        // if (this.item.origem == TipoOrigemPerfilEnum.ja_existente) {
        //   this.editando = false;
        // }
        // else {
          this.editando = true;
        // }
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getAllUsuarios() {
    this.serviceUsuario.getAll().subscribe(
      data => {
        this.listaUsuario = data
      },
      error => {
        // Handle the error in case of failure
        console.error('Error fetching states:', error);
      }
    )
  }

  getTiposOrigem(): TipoOrigemPerfilEnum[] {
    return TipoOrigemPerfilEnumMock.getLista();
  }

  changeTipoOrigem(): void {
    if (this.item.origem == TipoOrigemPerfilEnum.ja_existente) {
      this.getAllUsuarios();
      this.editando = false;
    }
    if (this.item.origem == TipoOrigemPerfilEnum.novo) {
      this.cleanItem();
      this.editando = true;
    }
    else {
      this.editando = false;
    }
  }

  carregaListagem() {
    this.getAllUsuarios()
    if (!this.editando && this.novo && this.item.origem == TipoOrigemPerfilEnum.ja_existente && this.listaUsuario != null && this.listaUsuario.length >= 1) {
      return true;
    }
    else {
      return false;
    }
  }
  
  changeNomeListaEmpresa() {
    if (this.itemUsuario == null) {
      this.cleanItem();
      this.item.origem = TipoOrigemPerfilEnum.novo
    }    
    else {
      this.itemNomeListaForUsuario(this.itemUsuario);
    }
  }

  openDetalhes(): boolean{
    if (this.item.origem == TipoOrigemPerfilEnum.ja_existente) {
        if (this.item.nome != null) {
          return true;
        }
        else return false;
    }
    else if (this.item.origem == TipoOrigemPerfilEnum.novo) {
      return true;
    }
    else {
      return false;
    }
  }

  cleanItem(): void{
    this.item = {} as NomeLista;
    this.item.perfil = {} as Usuario
  }

  itemNomeListaForUsuario(usuario: Usuario): void{
    this.cleanItem();
    this.item.documento = usuario.cpf
    this.item.nome = usuario.nome
    this.item.origem = TipoOrigemPerfilEnum.ja_existente
    this.item.possui_perfil = true
    this.item.perfil = usuario
  }

  openAlertaOrigem(): boolean {
    return this.openDetalhes() && this.item != null && this.item.possui_perfil;
  }
  
}

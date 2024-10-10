import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Cliente } from 'app/models/empresa/cliente';
import { PlanoContratado, PlanoContratadoMock } from 'app/models/empresa/plano-contratado';
import { TipoPlanoContratadoEnum } from 'app/models/enum/tipo-plano-contratado.enum';
import { ClienteService } from 'app/services/cliente.service';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';

@Component({
  selector: 'app-planos_contrato',
  templateUrl: './planos_contrato.component.html',
  styleUrls: ['./planos_contrato.component.scss']
})
export class PlanoContratoComponent {
  name = 'Jane';
  teste = undefined;
  valid = false;
  dialog: boolean = false

  item?: Cliente;
  items: MenuItem[] | undefined;

  planosPossiveis?: PlanoContratado[]

  showDetalhePlano: boolean = false;

    home: MenuItem | undefined;
    constructor(private service: ClienteService, private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute, private router: Router) {
      this.getItem(1);
     }

    ngOnInit() {
      this.items = [{ label: 'Cadastro', url: './cadastro', target: '_self'}, { label: 'Planos Contratado' }];

      this.home = { icon: 'pi pi-home', routerLink: '/' };

      this.planosPossiveis = [PlanoContratadoMock.getMockIniciante(), PlanoContratadoMock.getMockIntermediario(), PlanoContratadoMock.getMockAvancado()]
        
        
    }

    getItem(idEmpresa: number) {
      this.service.getClienteById(+idEmpresa).subscribe(
        data => {
          this.item = data
        },
        error => {
          // Handle the error in case of failure
          console.error('Error fetching states:', error);
        }
      )
    }

    validate() {
      if (this.teste == null) {
        this.valid = true;
      }
      else {
        this.valid = false;
      }
    }

    verDetalhesPlano() {
      this.showDetalhePlano = !this.showDetalhePlano
    }

    getTipoStarter(): boolean {
      return this.item?.plano_contratado?.tipo == TipoPlanoContratadoEnum.iniciante
    }

    getTipoPro(): boolean {
      return this.item?.plano_contratado?.tipo == TipoPlanoContratadoEnum.intermediário
    }

    getTipoPremium(): boolean {
      return this.item?.plano_contratado?.tipo == TipoPlanoContratadoEnum.avançado
    }

    openNew() {
      this.dialog = true;
    }

    jaPossuiPlano(tipo : TipoPlanoContratadoEnum): boolean{
      return this.item?.plano_contratado?.tipo != tipo
    }

    
}

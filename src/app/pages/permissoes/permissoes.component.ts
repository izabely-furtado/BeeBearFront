import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Permissao } from 'app/models/permissao';
import { GeralUtil } from 'app/utils/geral.util';
import { MenuService } from 'app/utils/menu.list';
import { PermissoesService } from 'app/utils/permissoes.list';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';

@Component({
  selector: 'app-permissoes',
  templateUrl: './permissoes.component.html',
  styleUrls: ['./permissoes.component.scss']
})
export class PermissoesComponent {
  name = 'Jane';
  teste = undefined;
  valid = false;

  items: MenuItem[] | undefined;
  items2: MenuItem[] | undefined;
  position: string = 'top';
  positionOptions: any

  home: MenuItem | undefined;

  statuses!: any[];
  responsiveOptions;

  dialog: boolean = false;
  lista!: Permissao[];
  item: Permissao  = {id : 0};
  selecteds!: Permissao[] | null;

  submitted: boolean = false;

  private yourIdEvento: string = "";
  @Input() set idEvento(id: string) { this.yourIdEvento = id; }

  constructor(private messageService: MessageService, private confirmationService: ConfirmationService, private route: ActivatedRoute, private router: Router) { 
    this.responsiveOptions = MenuService.getResponsiveOptions();
  }

  ngOnInit() {
    this.items = [{ label: 'Permissões' }];

    this.home = { icon: 'pi pi-home', routerLink: '/' };

    this.items2 = MenuService.getItemsMenuPermissoes();
    this.positionOptions = MenuService.getPositionOptions();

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
    this.item = {} as Permissao;
    this.dialog = true;
  }

  getAll() {
    this.lista = PermissoesService.getPermissoes();
  }

  edit(item: Permissao) {
    this.item = { ...item };
    this.dialog = true;
  }

  delete(item: Permissao) {
    this.confirmationService.confirm({
      message: 'Você tem certeza que deseja deletar ' + item.tipo + '?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.lista = this.lista.filter((val) => val.id !== item.id);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Item Deletado', life: 3000 });
      }
    });
  }

  hideDialog() {
    this.dialog = false;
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
      this.dialog = false;
    }
  }

  abrirLink(url: string) {
    this.router.navigate([`permissoes/${url}`]);
  }

}

import { Component } from '@angular/core';
import { MenuService } from 'app/utils/menu.list';
import { MenuItem  } from 'primeng/api';


@Component({
  selector: 'app-menu-lateral-permissoes',
  templateUrl: './menu-lateral-permissoes.component.html',
  styleUrls: ['./menu-lateral-permissoes.component.scss']
})
export class MenuLateralPermissoesComponent {
  items: MenuItem[] | undefined;

    position: string = 'left';

    public static positionOptions = MenuService.getPositionOptions

    ngOnInit() {
        this.items = MenuService.getItemsMenuPermissoes();
    }
}

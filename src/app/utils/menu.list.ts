import { MenuItem } from "primeng/api";

export class MenuService {
    
  public static getPositionOptions() {
      return [
        {
            label: 'Bottom',
            value: 'bottom'
        },
        {
            label: 'Top',
            value: 'top'
        },
        {
            label: 'Left',
            value: 'left'
        },
        {
            label: 'Right',
            value: 'right'
        }
    ];
  }


  public static getItemsMenuCadastro(): MenuItem[] {
      return [
          
        //   {
        //       label: 'Permissões',
        //       icon: './assets/images/3D-Icons/39.png',
        //       url: './permissoes',
        //       target: '_self'
        //   },
          {
              label: 'Endereços',
              icon: './assets/images/3D-Icons/59.png',
              url: './cadastro/enderecos',
              target: '_self'
          },
          {
            label: 'Contato',
            icon: './assets/images/3D-Icons/61.png',
            url: './cadastro/contato',
            target: '_self'
          },
          {
            label: 'Parceiros',
            icon: './assets/images/3D-Icons/67.png',
            url: './cadastro/parceiros',
            target: '_self'
          },
          {
            label: 'Colaboradores',
            icon: './assets/images/3D-Icons/70.png',
            url: './cadastro/colaboradores',
            target: '_self'
          },
          {
              label: 'Produtos',
              icon: './assets/images/3D-Icons/65.png',
              url: './cadastro/produtos',
              target: '_self'
          },
          {
              label: 'Regras',
              icon: './assets/images/3D-Icons/62.png',
              url: './cadastro/regras',
              target: '_self'
          },
          {
            label: 'Lotes/Ingressos',
            icon: './assets/images/3D-Icons/63.png',
            url: './cadastro/lotes_ingressos',
            target: '_self'
          },
          {
            label: 'Cupons',
            icon: './assets/images/3D-Icons/66.png',
            url: './cadastro/cupons',
            target: '_self'
          },
          {
              label: 'Eventos',
              icon: './assets/images/3D-Icons/64.png',
              url: './cadastro/eventos',
              target: '_self'
          }
      ];
  }

  public static getItemsMenuPermissoes(): MenuItem[] {
    return [
        
        {
            label: 'Administrativo',
            icon: './assets/images/3D-Icons/60.png',
            url: './permissoes/Administrativo',
            target: '_self'
        },
        {
          label: 'Apenas visualização',
          icon: './assets/images/3D-Icons/31.png',
          url: './permissoes/Apenas%20visualização',
          target: '_self'
        },
        {
          label: 'Cadastro',
          icon: './assets/images/3D-Icons/32.png',
          url: './permissoes/Cadastro',
          target: '_self'
        },
        {
            label: 'Eventos',
            icon: './assets/images/3D-Icons/64.png',
            url: './permissoes/Eventos',
            target: '_self'
        },
        {
          label: 'Influencer',
          icon: './assets/images/3D-Icons/8.png',
          url: './permissoes/Influencer',
          target: '_self'
        },
        {
            label: 'Lotes/Ingressos',
            icon: './assets/images/3D-Icons/66.png',
            url: './permissoes/Ingressos',
            target: '_self'
        },
        {
            label: 'Musical',
            icon: './assets/images/3D-Icons/72.png',
            url: './permissoes/Musical',
            target: '_self'
        },
        {
          label: 'Controle de Estoque',
          icon: './assets/images/3D-Icons/17.png',
          url: './permissoes/Controle%20de%20Estoque',
          target: '_self'
        },
        {
            label: 'Recursos Humanos',
            icon: './assets/images/3D-Icons/70.png',
            url: './permissoes/Recursos%20Humanos',
            target: '_self'
        },
        {
            label: 'Investidor',
            icon: './assets/images/3D-Icons/52.png',
            url: './permissoes/Investidor',
            target: '_self'
        }
    ];
}

public static getItemsMenuRanking(): MenuItem[] {
  return [
      
      {
          label: 'TOP do TOP',
          icon: './assets/images/3D-Icons/30.png',
          url: './ranking/tipo/TOP%20do%20TOP',
          target: '_self'
      },
      {
        label: 'No Tempo',
        icon: './assets/images/3D-Icons/73.png',
        url: './ranking/No%20Tempo',
        target: '_self'
      },
      {
          label: 'Melhores Colaboradores',
          icon: './assets/images/3D-Icons/54.png',
          url: './ranking/tipo/Melhores%20Colaboradores',
          target: '_self'
      },
      {
        label: 'Melhores Eventos',
        icon: './assets/images/3D-Icons/34.png',
        url: './ranking/tipo/Melhores%20Eventos',
        target: '_self'
      },
      {
        label: 'Melhores Produtos',
        icon: './assets/images/3D-Icons/29.png',
        url: './ranking/tipo/Melhores%20Produtos',
        target: '_self'
      },
      {
        label: 'Pode Melhorar',
        icon: './assets/images/3D-Icons/5.png',
        url: './ranking/tipo/Pode%20Melhorar',
        target: '_self'
      },
  ];
}

public static getItemsMenuEventos(): MenuItem[] {
  return [
      
      {
          label: 'Com Pendências',
          icon: './assets/images/3D-Icons/45.png',
          url: './eventos/tipo/Com%20Pendências',
          target: '_self'
      },
      {
        label: 'Ocorrendo Hoje',
        icon: './assets/images/3D-Icons/23.png',
        url: './eventos/tipo/Ocorrendo%20Hoje',
        target: '_self'
      },
      {
        label: 'Mais Acessados',
        icon: './assets/images/3D-Icons/48.png',
        url: './eventos/tipo/Mais%20Acessados',
        target: '_self'
      },
      {
        label: 'Iniciados',
        icon: './assets/images/3D-Icons/64.png',
        url: './eventos/tipo/Iniciados',
        target: '_self'
      },
      {
      label: 'Finalizados',
        icon: './assets/images/3D-Icons/62.png',
        url: './eventos/tipo/Finalizados',
        target: '_self'
      },
      {
        label: 'Cancelados',
        icon: './assets/images/3D-Icons/5.png',
        url: './eventos/tipo/Cancelados',
        target: '_self'
      },
  ];
}

public static getItemsMenuFaturamento(): MenuItem[] {
  return [
      
      {
          label: 'Geral',
          icon: './assets/images/3D-Icons/52.png',
          url: './faturamento/Geral',
          target: '_self'
      },
      {
        label: 'Eventos',
        icon: './assets/images/3D-Icons/64.png',
        url: './faturamento/Eventos',
        target: '_self'
      },
      {
          label: 'Produtos',
          icon: './assets/images/3D-Icons/36.png',
          url: './faturamento/Produtos',
          target: '_self'
      },
  ];
}
  public static getItemsMenu() {
    return [
        {
            label: 'Empresa',
            icon: './assets/images/3D-Icons/52.png',
            url: './empresa',
            target: '_self'
        },
        // {
        //     label: 'Visão Empresarial',
        //     icon: './assets/images/3D-Icons/23.png',
        //     url: './visao',
        //     target: '_self'
        // },
        {
            label: 'Cadastros',
            icon: './assets/images/3D-Icons/32.png',
            url: './cadastro',
            target: '_self'
        },
        {
            label: 'Eventos',
            icon: './assets/images/3D-Icons/43.png',
            url: './eventos',
            target: '_self'
        },
        {
            label: 'Permissões',
            icon: './assets/images/3D-Icons/35.png',
            url: './permissoes',
            target: '_self'
        },
        {
            label: 'Ranking',
            icon: './assets/images/3D-Icons/55.png',
            url: './ranking',
            target: '_self'
        },
        {
            label: 'Faturamento',
            icon: './assets/images/3D-Icons/19.png',
            url: './faturamento',
            target: '_self'
        },
        {
            label: 'Plano Contratado',
            icon: './assets/images/3D-Icons/39.png',
            url: './plano_contratado',
            target: '_self'
        },
        {
            label: 'Perfil',
            icon: './assets/images/3D-Icons/18.png',
            url: './perfil',
            target: '_self'
        }
    ];
  }

  public static getResponsiveOptions() {
    return [
      {
          breakpoint: '1024px',
          numVisible: 3,
          numScroll: 3
      },
      {
          breakpoint: '768px',
          numVisible: 2,
          numScroll: 2
      },
      {
          breakpoint: '560px',
          numVisible: 1,
          numScroll: 1
      }
    ];
  }


}
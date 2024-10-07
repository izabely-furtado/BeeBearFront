
import { MockRandom } from "app/utils/mock-random";
import { TipoPlanoContratadoEnum, TipoPlanoContratadoEnumMock } from "../enum/tipo-plano-contratado.enum";

export interface PlanoContratado {
    id: number
    
    tipo: TipoPlanoContratadoEnum
    quant_usuarios_max: number
    gerenciamento_de_permissoes: boolean
    gerencia_produtos: boolean
    gerencia_parceiros: boolean
    usa_base_dados_bee_bear: boolean
    mostra_ranking: boolean
    mostra_informações_gerais_bee_bear: boolean
}

export class PlanoContratadoMock {
    static lista: PlanoContratado[];

    public static getMock(): PlanoContratado {
        let funcaoTipo = TipoPlanoContratadoEnumMock.getMock()
        if (funcaoTipo == TipoPlanoContratadoEnum.iniciante) {
            return this.getMockIniciante()
        }
        else if (funcaoTipo == TipoPlanoContratadoEnum.intermediário) {
            return this.getMockIntermediario()
        }
        else if (funcaoTipo == TipoPlanoContratadoEnum.avançado) {
            return this.getMockAvancado()
        }
        else return this.getMockIniciante()
    }

    public static getMockIniciante(): PlanoContratado {
        return {
            id: MockRandom.getInteger(1, 100),
            tipo: TipoPlanoContratadoEnum.iniciante,
            quant_usuarios_max: 3,
            gerenciamento_de_permissoes: false,
            gerencia_produtos: true,
            gerencia_parceiros: false,
            usa_base_dados_bee_bear: true,
            mostra_ranking: false,
            mostra_informações_gerais_bee_bear: false
        };
    }

    public static getMockIntermediario(): PlanoContratado {
        return {
            id: MockRandom.getInteger(1, 100),
            tipo: TipoPlanoContratadoEnum.intermediário,
            quant_usuarios_max: 20,
            gerenciamento_de_permissoes: true,
            gerencia_produtos: true,
            gerencia_parceiros: true,
            usa_base_dados_bee_bear: true,
            mostra_ranking: false,
            mostra_informações_gerais_bee_bear: false
        };
    }

    public static getMockAvancado(): PlanoContratado {
        return {
            id: MockRandom.getInteger(1, 100),
            tipo: TipoPlanoContratadoEnum.avançado,
            quant_usuarios_max: 999,
            gerenciamento_de_permissoes: true,
            gerencia_produtos: true,
            gerencia_parceiros: true,
            usa_base_dados_bee_bear: true,
            mostra_ranking: true,
            mostra_informações_gerais_bee_bear: true
        };
    }

    public static getMockArray(quantidade : number) : PlanoContratado[]{
        this.lista = [];
        for (let i = 0; i < quantidade; i++) {
            this.lista.push(PlanoContratadoMock.getMock());
          }
        return this.lista;
    }

    
}

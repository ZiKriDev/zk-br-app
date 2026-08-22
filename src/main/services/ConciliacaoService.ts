import { TransacaoExtrato } from './ExtratoParser';
import { LancamentoPlanilha } from './PlanilhaParser';

export interface Divergencia {
  data: string;
  valorExtrato: number;
  valorPlanilha: number;
  diferenca: number;
}

export interface ResultadoConciliacao {
  sucesso: boolean;
  divergencias: Divergencia[];
  mensagem: string;
}

export class ConciliacaoService {
  static processar(extrato: TransacaoExtrato[], planilha: LancamentoPlanilha[]): ResultadoConciliacao {
    const divergencias: Divergencia[] = [];
    const totaisExtrato = this.agruparPorData(extrato, 'data');
    const totaisPlanilha = this.agruparPorData(planilha, 'dataEntrada');

    const todasAsDatas = Array.from(new Set([...Object.keys(totaisExtrato), ...Object.keys(totaisPlanilha)]));

    for (const data of todasAsDatas) {
      const valorExtrato = totaisExtrato[data] || 0;
      const valorPlanilha = totaisPlanilha[data] || 0;

      const diferenca = Math.abs(valorExtrato - valorPlanilha);

      if (diferenca > 0.01) {
        divergencias.push({
          data,
          valorExtrato: parseFloat(valorExtrato.toFixed(2)),
          valorPlanilha: parseFloat(valorPlanilha.toFixed(2)),
          diferenca: parseFloat(diferenca.toFixed(2))
        });
      }
    }

    const sucesso = divergencias.length === 0;

    return {
      sucesso,
      divergencias,
      mensagem: sucesso 
        ? 'Operação finalizada: Não há divergências na conciliação bancária.' 
        : 'Operação finalizada: Foram encontradas divergências nos somatórios diários.'
    };
  }

  private static agruparPorData(lista: any[], campoData: string): Record<string, number> {
    return lista.reduce((acc, item) => {
      const data = item[campoData];
      if (!data) return acc;

      const multiplicador = item.tipo === 'C' ? 1 : -1;
      const valorLiquido = item.valor * multiplicador;

      acc[data] = (acc[data] || 0) + valorLiquido;
      return acc;
    }, {} as Record<string, number>);
  }
}
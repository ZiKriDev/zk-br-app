import * as fs from 'fs';
import * as cheerio from 'cheerio';

export interface TransacaoExtrato {
  data: string;
  documento: string;
  historico: string;
  valor: number;
  tipo: 'C' | 'D';
}

export class ExtratoParser {
  static parse(filePath: string): TransacaoExtrato[] {
    const html = fs.readFileSync(filePath, 'utf-8');
    const $ = cheerio.load(html);
    const transacoes: TransacaoExtrato[] = [];

    $('table.movimentacao tbody tr').each((_, element) => {
      const tds = $(element).find('td');

      if (tds.length < 5) return;

      const data = $(tds[0]).text().replace(/^\s+|\s+$/g, '');
      const documento = $(tds[1]).text().replace(/^\s+|\s+$/g, '');
      const historico = $(tds[2]).text().replace(/^\s+|\s+$/g, '');
      const valorBruto = $(tds[3]).text().replace(/^\s+|\s+$/g, '');

      if (!data || historico === 'SALDO ANTERIOR' || historico === 'SALDO DIA') {
        return;
      }

      const partes = valorBruto.split(' ');
      const valorStr = partes[0];
      const tipoStr = partes[1];

      if (!valorStr || !tipoStr) return;

      const valorFormatado = valorStr.replace(/\./g, '').replace(',', '.');
      const valor = parseFloat(valorFormatado);
      const tipo = tipoStr as 'C' | 'D';

      transacoes.push({
        data,
        documento,
        historico,
        valor,
        tipo
      });
    });

    return transacoes;
  }
}
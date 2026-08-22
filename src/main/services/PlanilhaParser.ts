import * as xlsx from 'xlsx';

export interface LancamentoPlanilha {
  conciliado: boolean;
  dataEmissao: string;
  dataEntrada: string;
  valor: number;
  descricao: string;
  operacao: string;
  tipo: 'C' | 'D';
}

export class PlanilhaParser {
  static parse(filePath: string): LancamentoPlanilha[] {
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0]; 

    if (!sheetName) {
      throw new Error("O arquivo Excel fornecido está vazio ou é inválido.");
    }

    const sheet = workbook.Sheets[sheetName];

    if (!sheet) {
      throw new Error(`A aba ${sheetName} não pôde ser lida ou não contém dados.`);
    }

    const rawData = xlsx.utils.sheet_to_json<any>(sheet, { header: "A", range: 1 });

    return rawData.map(row => {
      const operacaoRaw = String(row['H'] || '').trim();
      const tipo = operacaoRaw.includes('001') ? 'C' : 'D';

      return {
        conciliado: String(row['B']).trim().toLowerCase() === 'true',
        
        dataEmissao: this.formatarData(row['C']),
        dataEntrada: this.formatarData(row['D']),
        
        valor: parseFloat(row['F']) || 0,
        
        descricao: String(row['G'] || '').trim(),
        
        operacao: operacaoRaw,
        tipo
      };
    });
  }

  private static formatarData(excelDate: any): string {
    if (!excelDate) return '';
    
    if (typeof excelDate === 'number') {
      const parsedDate = xlsx.SSF.parse_date_code(excelDate);
      const dia = String(parsedDate.d).padStart(2, '0');
      const mes = String(parsedDate.m).padStart(2, '0');
      return `${dia}/${mes}/${parsedDate.y}`;
    }
    
    return String(excelDate).trim();
  }
}
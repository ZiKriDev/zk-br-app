import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';

import { ExtratoParser } from './services/ExtratoParser';
import { PlanilhaParser } from './services/PlanilhaParser';
import { ConciliacaoService } from './services/ConciliacaoService';

let mainWindow: BrowserWindow | null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
    frame: false,
    icon: path.join(__dirname, '../../renderer/public/logo.png'),
    webPreferences: {
      preload: path.join(__dirname, '../preload/preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  const isDev = !app.isPackaged;

  if (isDev) {
    mainWindow.loadURL('http://localhost:3000')
      .catch(err => console.error("Erro ao carregar o servidor do Next.js:", err));
  } else {
    mainWindow.loadFile(path.join(__dirname, '../../src/renderer/out/index.html'))
      .catch(err => console.error("Falha ao encontrar o arquivo estático no pacote:", err));
  }
}

app.whenReady().then(() => {
  createWindow();

  ipcMain.handle('dialog:selectExtrato', async () => {
    const result = await dialog.showOpenDialog({ properties: ['openFile'], filters: [{ name: 'HTML', extensions: ['htm', 'html'] }] });
    return result.filePaths[0];
  });

  ipcMain.handle('dialog:selectPlanilha', async () => {
    const result = await dialog.showOpenDialog({ properties: ['openFile'], filters: [{ name: 'Excel', extensions: ['xls', 'xlsx'] }] });
    return result.filePaths[0];
  });

  ipcMain.handle('process:conciliar', async (event, extratoPath, planilhaPath) => {
  try {
    const dadosExtrato = ExtratoParser.parse(extratoPath);
    const dadosPlanilha = PlanilhaParser.parse(planilhaPath);
    
    return ConciliacaoService.processar(dadosExtrato, dadosPlanilha);
  } catch (error) {
    console.error("Erro na camada de serviço:", error);
    return { 
      sucesso: false, 
      divergencias: [], 
      mensagem: "Erro interno ao processar os arquivos. Verifique os formatos." 
    };
  }
});

ipcMain.on('window:minimize', () => {
    mainWindow?.minimize();
  });

  ipcMain.on('window:maximize', () => {
    if (mainWindow?.isMaximized()) {
      mainWindow?.unmaximize();
    } else {
      mainWindow?.maximize();
    }
  });

  ipcMain.on('window:close', () => {
    mainWindow?.close();
  });
});
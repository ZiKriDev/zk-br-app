import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
  selectExtrato: () => ipcRenderer.invoke('dialog:selectExtrato'),
  selectPlanilha: () => ipcRenderer.invoke('dialog:selectPlanilha'),
  processarConciliacao: (extratoPath: string, planilhaPath: string) => 
    ipcRenderer.invoke('process:conciliar', extratoPath, planilhaPath),
  
  minimizeWindow: () => ipcRenderer.send('window:minimize'),
  maximizeWindow: () => ipcRenderer.send('window:maximize'),
  closeWindow: () => ipcRenderer.send('window:close'),
});
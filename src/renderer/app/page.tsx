'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

interface Divergencia {
  data: string;
  valorExtrato: number;
  valorPlanilha: number;
  diferenca: number;
}

interface ResultadoConciliacao {
  sucesso: boolean;
  divergencias: Divergencia[];
  mensagem: string;
}

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  
  const [extratoPath, setExtratoPath] = useState<string | null>(null);
  const [planilhaPath, setPlanilhaPath] = useState<string | null>(null);
  const [resultado, setResultado] = useState<ResultadoConciliacao | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const getApi = () => {
    if (typeof window !== 'undefined') {
      return (window as any).api;
    }
    return null;
  };

  const handleSelectExtrato = async () => {
    const api = getApi();
    if (!api) return;
    
    const path = await api.selectExtrato();
    if (path) setExtratoPath(path);
  };

  const handleSelectPlanilha = async () => {
    const api = getApi();
    if (!api) return;

    const path = await api.selectPlanilha();
    if (path) setPlanilhaPath(path);
  };

  const handleConciliar = async () => {
    const api = getApi();
    if (!api || !extratoPath || !planilhaPath) return;
    
    setLoading(true);
    setResultado(null);
    
    try {
      const res = await api.processarConciliacao(extratoPath, planilhaPath);
      setResultado(res);
    } catch (error) {
      console.error("Erro na comunicação com o backend:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  };

  const getFileName = (fullPath: string) => fullPath.replace(/^.*[\\\/]/, '');

  const handleMinimize = () => getApi()?.minimizeWindow();
  const handleMaximize = () => getApi()?.maximizeWindow();
  const handleClose = () => getApi()?.closeWindow();

  const IconMinimize = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="1" y1="6" x2="11" y2="6"></line>
    </svg>
  );

  const IconMaximize = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1.5" y="1.5" width="9" height="9" rx="1"></rect>
    </svg>
  );

  const IconClose = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="2" y1="2" x2="10" y2="10"></line>
      <line x1="2" y1="10" x2="10" y2="2"></line>
    </svg>
  );

  const IconFile = () => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
    </svg>
  );

  const IconCheck = () => (
    <svg fill="none" stroke="#059669" viewBox="0 0 24 24" width="20" height="20">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
    </svg>
  );

  const IconSync = () => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
    </svg>
  );

  const Spinner = () => (
    <svg className={styles.spinner} fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  if (showSplash) {
    return (
      <div className={styles.splashContainer}>
        <img src="./logo.svg" alt="ZK Bank Reconciliation Logo" className={styles.splashLogo} />
        <h1 className={styles.splashTitle}>ZiKri Bank Reconciliation Software</h1>
        <p className={styles.splashCredits}>Feito por Cláudio Zicri (ZiKriDev)</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.titlebar}>
        <div className={styles.windowControls}>
          <button className={styles.controlBtn} onClick={handleMinimize} title="Minimizar">
            <IconMinimize />
          </button>
          <button className={styles.controlBtn} onClick={handleMaximize} title="Maximizar">
            <IconMaximize />
          </button>
          <button className={`${styles.controlBtn} ${styles.closeBtn}`} onClick={handleClose} title="Fechar">
            <IconClose />
          </button>
        </div>
      </div>

      <header className={styles.header}>
        <img src="./logo.svg" alt="ZK Bank Reconciliation Logo" className={styles.logo} />
        <h1>Conciliação Bancária</h1>
        <p>Validação automatizada e inteligente de somatórios diários</p>
      </header>

      <div className={styles.controlPanel}>
        <section className={styles.actions}>
          <button className={styles.btn} onClick={handleSelectExtrato}>
            {extratoPath ? <IconCheck /> : <IconFile />}
            {extratoPath ? 'Extrato Vinculado' : 'Importar Extrato (HTML)'}
          </button>
          
          <button className={styles.btn} onClick={handleSelectPlanilha}>
            {planilhaPath ? <IconCheck /> : <IconFile />}
            {planilhaPath ? 'Planilha Vinculada' : 'Importar Lançamentos (XLS)'}
          </button>
          
          <button 
            className={`${styles.btn} ${styles.btnPrimary}`} 
            onClick={handleConciliar}
            disabled={!extratoPath || !planilhaPath || loading}
          >
            {loading ? <Spinner /> : <IconSync />}
            {loading ? 'Processando...' : 'Executar Conciliação'}
          </button>
        </section>

        <div className={styles.fileStatus}>
          {extratoPath && <div>Extrato: <span className={styles.fileName}>{getFileName(extratoPath)}</span></div>}
          {planilhaPath && <div>Planilha: <span className={styles.fileName}>{getFileName(planilhaPath)}</span></div>}
        </div>
      </div>

      {resultado && (
        <section>
          {resultado.sucesso ? (
            <div className={styles.successBox}>
              <IconCheck />
              <div style={{ marginTop: '0.5rem' }}>{resultado.mensagem}</div>
            </div>
          ) : (
            <>
              <div className={styles.summaryHeader}>
                <h2>Resumo da Auditoria</h2>
                <div className={styles.badgeDivergence}>
                  {resultado.divergencias.length} {resultado.divergencias.length === 1 ? 'Data Divergente' : 'Datas Divergentes'}
                </div>
              </div>

              <div className={styles.grid}>
                {resultado.divergencias.map((div, index) => (
                  <div key={index} className={styles.card}>
                    <div className={styles.cardHeader}>
                      <span className={styles.cardDate}>{div.data}</span>
                      <svg fill="none" stroke="#ef4444" viewBox="0 0 24 24" width="24" height="24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                      </svg>
                    </div>
                    <div className={styles.cardBody}>
                      <div className={styles.row}>
                        <span className={styles.label}>Consolidado Extrato:</span>
                        <span className={styles.value}>{formatarMoeda(div.valorExtrato)}</span>
                      </div>
                      <div className={styles.row}>
                        <span className={styles.label}>Consolidado Planilha:</span>
                        <span className={styles.value}>{formatarMoeda(div.valorPlanilha)}</span>
                      </div>
                      <div className={styles.divergence}>
                        <span>Diferença Encontrada:</span>
                        <span>{formatarMoeda(div.diferenca)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
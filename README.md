<p align="center">
  <img src="https://i.imgur.com/6muXr9j.png" alt="Logos" width="450">
</p>

<h2 align="center">ZK Bank Reconciliation App</h2> <p align="center"> O aplicativo desktop ZK BR permite ao usuário comparar o extrato bancário em formato HTML que o banco <b>Caixa Econômica</b> fornece, com a planilha de lançamentos de formato XLS gerada pelo sistema <b>Mastermaq</b>, garantindo ao usuário que faz conciliações bancárias maior segurança ao eliminar o erro humano. </p>

## ❓ Por que utilizar

✅ O ZK Bank Reconciliation é ideal para o departamento contábil e financeiro porque:

- **Elimina o Erro Humano:** Automatiza o confronto de centenas de linhas de extrato contra lançamentos em segundos.
- **Auditoria de Somatórios Diários:** Verifica se o somatório das transações do dia bate exatamente com o valor lançado no sistema.
- **Identificação Visual de Gaps:** Agrupa e exibe divergências financeiras detalhadas por data em cards.
- **Segurança Nativa Desktop:** Roda localmente na máquina do usuário sem expor dados confidenciais de transações bancárias na web.

## 💻 Pré-requisitos

Antes de começar, verifique se você atendeu aos seguintes requisitos:

- [Node.js 18+](https://nodejs.org/pt-br) para gerenciar pacotes e executar o ambiente;
- Gerenciador de pacotes ``npm`` (incluso nativamente com o Node.js).

## 🚀 Como Executar o Projeto

Para rodar a aplicação em ambiente de desenvolvimento, siga estas etapas:

``` YML
# 1. Clone este repositório
git clone https://github.com/ZiKriDev/zk-br-app.git

# 2. Navegue até a pasta do projeto
cd zk-br-app

# 3. Instale as dependências
npm install

# 4. Inicie o ambiente de desenvolvimento
npm run dev
```

## 📦 Gerando a Versão Nativa

Para gerar o instalador executável (.exe) para o Windows, execute a linha abaixo na raiz do projeto:

``` YML
npm run build
```

💡 __Dica:__ O instalador gerado e os arquivos binários ficarão salvos na pasta ``release/`` na raiz do projeto.

## 🥳 Parabéns!!

Se você leu tudo e chegou até aqui, parabéns. Mas por hoje é só! 🎉

<p align="center">
  <img src="https://media1.tenor.com/m/10yLXv8WvnsAAAAC/gift-take-a-bow.gif" alt="Thx">
</p>
::: {align="center"}
`<img src="icons/logo.jpg" alt="Logo Cogniflux" width="180">`{=html}

# Cogniflux

### Tecnologia assistiva para apoio à estimulação cognitiva

**Aplicação web interativa integrada a um sistema físico baseado em
ESP32**

[![HTML5](https://img.shields.io/badge/HTML5-Estrutura-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Estilização-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Lógica-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![ESP32](https://img.shields.io/badge/Hardware-ESP32-E7352C?logo=espressif&logoColor=white)](https://www.espressif.com/)
[![WebSocket](https://img.shields.io/badge/Comunicação-WebSocket-4353FF)](https://developer.mozilla.org/pt-BR/docs/Web/API/WebSocket)
:::

------------------------------------------------------------------------

## Sumário

-   [Sobre o projeto](#-sobre-o-projeto)
-   [Problema e proposta](#-problema-e-proposta)
-   [Objetivos](#-objetivos)
-   [Visão geral do funcionamento](#-visão-geral-do-funcionamento)
-   [Funcionalidades](#-funcionalidades)
-   [Atividades cognitivas](#-atividades-cognitivas)
-   [Adaptação de dificuldade](#-adaptação-de-dificuldade)
-   [Integração com ESP32](#-integração-com-esp32)
-   [Arquitetura do sistema](#-arquitetura-do-sistema)
-   [Tecnologias](#-tecnologias)
-   [Estrutura do repositório](#-estrutura-do-repositório)
-   [Execução local](#-execução-local)
-   [Configurações conhecidas](#-configurações-conhecidas)
-   [Escopo e limitações](#-escopo-e-limitações)
-   [Possíveis evoluções](#-possíveis-evoluções)
-   [Créditos](#-créditos)

------------------------------------------------------------------------

## 🧠 Sobre o projeto

O **Cogniflux** é um projeto de tecnologia assistiva desenvolvido como
Trabalho de Conclusão de Curso (TCC). Sua proposta é oferecer uma
experiência digital interativa com atividades que buscam estimular
diferentes habilidades cognitivas de pessoas com Alzheimer.

A solução foi concebida como um **totem interativo**, combinando uma
aplicação web --- executada em uma tela, como a de um tablet --- com
controles físicos conectados a um microcontrolador **ESP32**.

A aplicação reúne atividades com diferentes dinâmicas, organizadas em
uma interface própria. A interação pode ocorrer diretamente pela tela e,
na configuração integrada ao hardware, por botões físicos que enviam
comandos à aplicação.

O Cogniflux busca reunir tecnologia, acessibilidade e interação em uma
ferramenta de apoio. Seu propósito é complementar iniciativas de cuidado
e estimulação, sem substituir acompanhamento profissional.

## 🎯 Problema e proposta

Alterações cognitivas podem tornar atividades cotidianas e tarefas que
exigem memória, atenção, reconhecimento e raciocínio mais desafiadoras.
Nesse contexto, recursos digitais interativos podem oferecer atividades
organizadas e uma forma alternativa de interação.

A proposta do Cogniflux é:

-   reunir diferentes atividades em uma única interface;
-   oferecer uma navegação simples e centralizada;
-   permitir interação por tela e por controles físicos;
-   ajustar gradualmente o nível dos desafios de acordo com regras de
    desempenho implementadas no sistema;
-   explorar a integração entre desenvolvimento web e sistemas
    embarcados.

O projeto é uma solução tecnológica de apoio e **não é um dispositivo
médico**.

## 🧩 Objetivos

### Objetivo geral

Desenvolver uma solução interativa que combine software e hardware para
disponibilizar atividades de estimulação cognitiva em um totem de
utilização simples.

### Objetivos específicos

-   Desenvolver uma interface web para apresentar e executar as
    atividades.
-   Organizar os jogos em módulos JavaScript.
-   Oferecer diferentes tipos de desafios cognitivos.
-   Implementar regras de adaptação de dificuldade.
-   Integrar controles físicos por meio de um ESP32.
-   Utilizar comunicação WebSocket para transmitir comandos entre o
    hardware e a aplicação.
-   Estruturar uma aplicação que possa ser executada em um tablet ou
    disponibilizada pelo sistema embarcado.

## 🖥️ Visão geral do funcionamento

O sistema é composto por duas partes relacionadas:

1.  **Aplicação web:** apresenta a interface, organiza os jogos e
    processa as interações.
2.  **Sistema embarcado:** utiliza o ESP32 para ler os botões físicos e
    encaminhar os comandos à aplicação por WebSocket.

O repositório atual contém **somente a aplicação web**. O firmware do
ESP32 é mantido separadamente e, portanto, não está incluído neste
projeto do GitHub.

Em uma configuração integrada, os arquivos da aplicação web podem ser
disponibilizados pelo armazenamento LittleFS do ESP32, conforme a
organização do firmware.

## ✨ Funcionalidades

A aplicação foi estruturada para oferecer:

-   **Interface principal:** ponto de entrada para a experiência
    Cogniflux.
-   **Menu de atividades:** acesso às diferentes propostas de jogos.
-   **Módulos independentes:** lógica de cada atividade organizada em
    arquivos JavaScript.
-   **Elementos visuais próprios:** estilos, ícones e identidade visual
    do projeto.
-   **Interação por comandos:** suporte previsto para navegação por
    controles físicos, além da interação pela interface.
-   **Adaptação de dificuldade:** regras que ajustam o desafio a partir
    do desempenho registrado durante as atividades.
-   **Utilização em tablet:** projeto concebido para uma experiência em
    tela, incluindo configuração de tela cheia em dispositivos Android.

A disponibilidade de comandos físicos depende da execução do firmware
correspondente e do estabelecimento da comunicação WebSocket.

## 🎮 Atividades cognitivas

A proposta do Cogniflux reúne as 12 atividades abaixo. Os nomes
identificam as modalidades presentes no projeto; a dinâmica específica
de cada uma deve ser consultada em seu respectivo módulo JavaScript.

  -----------------------------------------------------------------------
  Atividade                           Descrição geral da proposta
  ----------------------------------- -----------------------------------
  **Objetos**                         Atividade de reconhecimento e
                                      interação com objetos.

  **Produtos**                        Atividade baseada na identificação
                                      ou seleção de produtos.

  **Categorias**                      Exercícios de associação e
                                      organização por categorias.

  **Pares**                           Atividade de identificação ou
                                      associação de pares.

  **Passos**                          Exercícios envolvendo etapas e
                                      organização de sequências de ações.

  **Pagamento**                       Situações de interação relacionadas
                                      a pagamentos.

  **Cálculo**                         Desafios envolvendo operações e
                                      raciocínio matemático.

  **Sequências**                      Exercícios de identificação ou
                                      continuação de sequências.

  **Animais**                         Atividade de reconhecimento de
                                      animais.

  **Cores**                           Atividade de identificação e
                                      interação com cores.

  **Palavras**                        Exercícios envolvendo palavras e
                                      memória verbal.

  **Stroop**                          Atividade inspirada no paradigma
                                      Stroop, envolvendo processamento de
                                      informações conflitantes.
  -----------------------------------------------------------------------

> **Nota de documentação:** esta tabela apresenta a finalidade geral
> sugerida pelos nomes das atividades. Regras, conteúdo, critérios de
> acerto e progressão podem variar por jogo e devem ser confirmados
> diretamente nos respectivos arquivos antes de serem descritos em maior
> profundidade.

## 📈 Adaptação de dificuldade

O projeto prevê um mecanismo de adaptação baseado em regras de
desempenho. Os parâmetros informados para a aplicação são:

-   **Aumento de dificuldade:** após 3 acertos consecutivos na primeira
    tentativa.
-   **Redução de dificuldade:** após 2 erros.

A intenção é ajustar gradualmente os desafios, evitando manter o usuário
sempre no mesmo nível de dificuldade.

Esse mecanismo deve ser entendido como uma lógica programada por regras.
Não deve ser confundido com inteligência artificial ou com uma avaliação
clínica. A forma exata como cada jogo aplica os níveis depende de sua
implementação.

## 🔌 Integração com ESP32

O Cogniflux foi concebido para trabalhar com controles físicos
conectados a um ESP32. O microcontrolador lê os botões e encaminha os
comandos à aplicação web por uma conexão WebSocket.

### Parâmetros de comunicação informados

  Parâmetro                                 Valor
  ----------------------------------------- ---------------
  Microcontrolador                          ESP32
  Protocolo de comunicação                  WebSocket
  Porta WebSocket                           `81`
  Endereço padrão informado                 `192.168.4.1`
  Armazenamento dos arquivos web no ESP32   LittleFS

O endereço e a porta acima correspondem à configuração informada para o
projeto. A conexão efetiva depende da configuração e da execução do
firmware.

### Mapeamento dos controles físicos

  Pino do ESP32   Função
  --------------- ----------------
  GPIO 4          Anterior
  GPIO 18         Próximo
  GPIO 15         OK / Confirmar
  GPIO 16 (RX2)   Início

### Comandos lógicos da interface

  Tecla lógica   Ação
  -------------- ----------------
  `1`            Anterior
  `2`            Próximo
  `3`            OK / Confirmar
  `4`            Voltar

### Fluxo de interação

Na arquitetura planejada, o fluxo de um comando físico é:

1.  O usuário pressiona um dos botões do totem.
2.  O ESP32 identifica a entrada acionada.
3.  O firmware envia o evento pela conexão WebSocket.
4.  A aplicação web recebe a mensagem.
5.  O JavaScript interpreta o comando recebido.
6.  A interface executa a ação correspondente, quando a conexão e o
    tratamento do evento estão disponíveis.

O firmware é responsável pela leitura elétrica dos botões e pelo envio
das mensagens. A aplicação web é responsável por interpretar os comandos
e atualizar a interface.

### Separação entre aplicação web e firmware

Este repositório contém a aplicação web:

-   HTML da interface;
-   estilos CSS;
-   scripts JavaScript;
-   módulos das atividades;
-   recursos visuais.

O código do ESP32 --- incluindo firmware, configuração dos pinos,
servidor WebSocket e disponibilização dos arquivos pelo LittleFS --- é
mantido em um projeto separado.

Por isso, clonar este repositório não instala nem grava firmware no
microcontrolador.

## 🏗️ Arquitetura do sistema

O diagrama abaixo representa a visão geral da solução e a relação entre
a interface e o hardware.

``` mermaid
flowchart TD
    U[Usuário] --> T[Tablet / Tela do totem]

    subgraph WEB["Aplicação web - este repositório"]
        T --> HTML[HTML - estrutura]
        T --> CSS[CSS - apresentação]
        T --> JS[JavaScript - lógica da aplicação]
        JS --> G[Jogo e atividades cognitivas]
        JS --> CMD[Tratamento dos comandos]
    end

    subgraph HW["Sistema embarcado - firmware separado"]
        B[Botões físicos] --> ESP[ESP32]
        ESP --> WS[WebSocket]
    end

    WS <-->|Eventos e comandos| CMD
```

### Fluxo dos botões físicos

``` mermaid
flowchart TD
    A[Usuário pressiona um botão] --> B[Entrada GPIO do ESP32]
    B --> C[Firmware identifica o botão]
    C --> D[Envio do comando por WebSocket]
    D --> E[Aplicação web recebe a mensagem]
    E --> F[JavaScript interpreta o comando]
    F --> G{Qual comando?}
    G -->|Anterior| H[Volta à opção anterior]
    G -->|Próximo| I[Avança para a próxima opção]
    G -->|OK| J[Confirma a opção]
    G -->|Início / Voltar| K[Executa a ação correspondente]
```

> Os diagramas representam a arquitetura e o fluxo lógico descritos para
> o projeto. A execução depende da implementação correspondente na
> aplicação e no firmware.

## 🛠️ Tecnologias

  -----------------------------------------------------------------------
  Tecnologia                          Aplicação no projeto
  ----------------------------------- -----------------------------------
  **HTML5**                           Estrutura da interface web.

  **CSS3**                            Estilização e organização visual.

  **JavaScript**                      Lógica da aplicação, interações e
                                      atividades.

  **ESP32**                           Microcontrolador utilizado na
                                      integração física do totem.

  **WebSocket**                       Canal de comunicação entre o
                                      firmware e a aplicação.

  **LittleFS**                        Sistema de arquivos utilizado para
                                      disponibilizar os arquivos web no
                                      ESP32.

  **Git**                             Controle de versão do código.

  **GitHub**                          Hospedagem do repositório e
                                      histórico de alterações.
  -----------------------------------------------------------------------

## 📁 Estrutura do repositório

A organização conhecida da aplicação web é:

``` text
CogniFlux/
├── css/
│   └── style.css
│
├── icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── logo.jpg
│
├── js/
│   ├── app.js
│   ├── icones.js
│   ├── motores.js
│   ├── nucleo.js
│   ├── jogo-animais.js
│   ├── jogo-calculo-rapido.js
│   ├── jogo-categorias.js
│   ├── jogo-cores.js
│   ├── jogo-memoria-palavras.js
│   ├── jogo-objetos.js
│   ├── jogo-pagamento.js
│   ├── jogo-pares.js
│   ├── jogo-passos.js
│   ├── jogo-produtos.js
│   ├── jogo-sequencias.js
│   ├── jogo-stop.js
│   ├── jogo-stroop.js
│   └── jogo.animais.js
│
├── index.html
├── .gitignore
└── README.md
```

**Responsabilidades gerais:**

-   `index.html`: documento principal da aplicação.
-   `css/`: arquivos de estilo da interface.
-   `icons/`: logotipo e ícones utilizados pela aplicação.
-   `js/`: scripts da aplicação, módulos centrais e atividades.
-   `js/app.js`: arquivo associado à inicialização e ao fluxo principal
    da aplicação.
-   `js/icones.js`: recursos e funções relacionados aos ícones.
-   `js/nucleo.js` e `js/motores.js`: módulos centrais da aplicação.

Os nomes e a árvore acima refletem a estrutura informada para este
repositório. Consulte os próprios arquivos para detalhes de
implementação e confirme a árvore atual caso novos módulos sejam
adicionados.

## ▶️ Execução local

### Pré-requisitos

-   Git instalado.
-   Navegador web atualizado.

Não há, nesta documentação, dependências de instalação por gerenciador
de pacotes identificadas.

### 1. Clonar o repositório

``` bash
git clone https://github.com/EduardoConceicaoBa/Cogniflux---TCC-.git
```

### 2. Entrar na pasta

``` bash
cd Cogniflux---TCC-
```

### 3. Abrir a aplicação

Uma primeira opção é abrir o arquivo `index.html` diretamente no
navegador.

No Windows, também é possível executar:

``` powershell
Start-Process .\index.html
```

Se a aplicação utilizar recursos que exigem um servidor HTTP, execute-a
por um servidor local compatível. Por exemplo, com a extensão **Live
Server** do Visual Studio Code, abra a pasta do projeto e inicie o
servidor pelo comando da extensão.

### 4. Testar a interface

-   Acesse a página inicial.
-   Verifique se os estilos e ícones são carregados.
-   Navegue pelas atividades disponíveis.
-   Teste as interações que não dependem do hardware.

### 5. Testar a integração física

Para testar os comandos físicos, é necessário também executar o firmware
correspondente no ESP32 e disponibilizar a conexão WebSocket esperada
pela aplicação.

Sem o ESP32, as funções que dependem dos botões físicos ou da conexão
com o microcontrolador podem não funcionar. A execução local da página,
por si só, não substitui o firmware.

## ⚙️ Configurações conhecidas

Os parâmetros padrão informados para a aplicação são:

  Configuração            Valor informado
  ----------------------- ----------------------------------------
  Quantidade de rodadas   `100`
  Memória de tabuleiros   `30`
  Som                     Ativado
  Voz                     Desativada
  Tela cheia              Configuração voltada a tablets Android

Esses valores são referências de configuração do projeto. A
possibilidade de alteração e o local em que cada parâmetro é definido
devem ser conferidos na implementação atual.

## ⚠️ Escopo e limitações

-   Este repositório contém somente a aplicação web; o firmware ESP32 é
    mantido separadamente.
-   A integração física depende do firmware, da configuração de rede e
    da conexão WebSocket.
-   A execução em navegador sem o hardware pode não disponibilizar os
    comandos físicos.
-   As regras de adaptação são programadas e não constituem diagnóstico
    ou avaliação neuropsicológica.
-   O Cogniflux não substitui acompanhamento médico, terapêutico ou de
    outros profissionais de saúde.
-   A documentação descreve a proposta e os parâmetros informados do
    projeto; o comportamento efetivo deve ser validado na versão
    executada.

## 🚀 Possíveis evoluções

Entre as possibilidades de evolução do Cogniflux estão:

-   ampliar as opções de acessibilidade e personalização da interface;
-   desenvolver novas atividades e variações de desafios;
-   aprimorar a experiência de uso em diferentes tamanhos de tela;
-   fortalecer o tratamento de falhas e reconexões WebSocket;
-   ampliar os recursos de acompanhamento de desempenho, respeitando a
    privacidade dos usuários;
-   aprofundar a documentação de instalação, montagem e manutenção do
    hardware;
-   documentar e versionar separadamente o firmware do ESP32.

Esses itens representam possibilidades futuras, não necessariamente
funcionalidades já implementadas.

## 👥 Créditos

**Cogniflux --- Trabalho de Conclusão de Curso (TCC)**

-   **Integrantes:** preencher com os nomes da equipe.
-   **Instituição:** preencher com o nome da instituição.
-   **Orientação:** preencher com o nome do(a) orientador(a).
-   **Ano:** preencher com o ano de apresentação.

------------------------------------------------------------------------

::: {align="center"}
Desenvolvido como um projeto de tecnologia assistiva, unindo
desenvolvimento web e sistemas embarcados.

**Cogniflux --- tecnologia e interação a serviço do cuidado.**
:::

> **Aviso:** o Cogniflux possui finalidade de apoio tecnológico e
> estimulação cognitiva. Não é um dispositivo médico, não realiza
> diagnóstico e não substitui acompanhamento profissional ou tratamento
> de saúde.

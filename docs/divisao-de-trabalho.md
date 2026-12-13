IFMG Campus Ibirité · Trabalho Interdisciplinar I: Extensão em Front-End

# Imperial Detail — Divisão de trabalho

Planejamento de desenvolvimento para cinco integrantes

Divisão em cinco frentes complementares, contemplando o site institucional, o agendamento interativo via WhatsApp e a integração com o Google Meu Negócio.

## 1. Distribuição das responsabilidades

Cada integrante edita apenas os próprios arquivos e cria arquivos novos na pasta da sua área. Para mudar um arquivo de outra área, avise o responsável antes.

### Anderson — Arquitetura e infraestrutura

- Configurar GitHub, React, Vite, Tailwind CSS e Shadcn UI
- Definir estrutura de pastas e componentes
- Desenvolver cabeçalho, menu e rodapé com créditos IFMG
- Criar componentes reutilizáveis
- Integrar os códigos dos integrantes
- Configurar hospedagem na Vercel

**Arquivos**

- `src/App.jsx`: componente raiz, que aplica o layout à página
- `src/main.jsx`: ponto de entrada, que carrega o React no navegador
- `src/index.css`: tema do site, com cores, fontes e estilos base
- `src/layouts/header.jsx`: cabeçalho com a marca e o menu
- `src/layouts/footer.jsx`: rodapé com redes sociais e créditos do IFMG
- `src/layouts/site-layout.jsx`: junta cabeçalho, conteúdo e rodapé
- `src/components/`: componentes reutilizáveis, como botões e títulos
- `public/`: arquivos servidos sem processamento, como o ícone da marca
- `package.json`: dependências e scripts do projeto
- `package-lock.json`: versões exatas das dependências
- `vite.config.js`: configuração do Vite, com os plugins de React e Tailwind
- `eslint.config.js`: regras de verificação do código

Complexidade: Alta

### Nathan — Página inicial e institucional

- Desenvolver Home e banner principal (Hero)
- Desenvolver Sobre Nós e apresentar diferenciais
- Aplicar identidade visual preta e dourada
- Implementar animações e transições
- Adaptar seções para dispositivos móveis

**Arquivos**

- `src/pages/home/home-page.jsx`: monta a página com as seções de todos, na ordem do protótipo
- `src/pages/home/hero.jsx`: banner principal, com o slogan e o botão de agendar
- `src/pages/about/about-section.jsx`: seção Sobre Nós, com a história e os diferenciais

Complexidade: Média/alta

### Pedro Berçam — Catálogo de serviços

- Desenvolver seção de serviços e cards interativos
- Apresentar lavagem tradicional, lavagem detalhada, ducha, descontaminação de vidros e remoção de chuva ácida
- Implementar descrições, imagens e ícones
- Integrar seleção de serviço com agendamento
- Garantir responsividade do catálogo

**Arquivos**

- `src/pages/services/services-section.jsx`: seção do catálogo, com a grade de cards
- `src/pages/services/service-card.jsx`: card de um serviço, com preço, duração e botão de agendar
- `src/pages/services/consulting-card.jsx`: card de consultoria pelo WhatsApp
- `src/pages/services/services-data.js`: lista e identificadores dos serviços, também usados pelo agendamento

Complexidade: Média/alta

### Pedro Henrique — Sistema de agendamento

- Desenvolver interface de agendamento
- Implementar seleção de serviço, data e horário
- Criar formulário com nome, telefone, modelo e placa do veículo
- Validar campos obrigatórios, datas e horários de funcionamento
- Gerar mensagem formatada e redirecionar para WhatsApp
- Testar fluxo de agendamento

**Arquivos**

- `src/pages/booking/booking-dialog.jsx`: janela de agendamento, com o formulário e o envio para o WhatsApp
- `src/pages/booking/`: novos arquivos do formulário e da validação

Complexidade: Alta

### Robson — Localização, contato e presença digital

- Desenvolver localização e contato
- Integrar Google Maps e exibir horários de funcionamento
- Integrar Instagram, Facebook e WhatsApp
- Configurar Google Meu Negócio e cadastrar fotos e informações
- Configurar SEO básico
- Vincular site ao perfil comercial do Google

**Arquivos**

- `src/pages/location/location-section.jsx`: seção de localização, com endereço, mapa e rotas
- `src/pages/location/address-data.js`: endereço e links do Google Maps
- `src/pages/contact/contact-section.jsx`: seção de contato, com WhatsApp, Instagram e Facebook
- `index.html`: título e descrição do site para SEO

Complexidade: Média/alta

### Todos

- `src/assets/`: imagens de cada seção
- `src/utils/`: funções auxiliares compartilhadas

## 2. Divisão visual do site

![Divisão visual do site por integrante](divisao-visual.png)

| Seção | Responsável |
|---|---|
| Cabeçalho e navegação | Anderson |
| Hero — Cuidado que transforma o seu carro | Nathan |
| Catálogo dos cinco serviços | Pedro Berçam |
| Sobre Nós | Nathan |
| Agendamento — serviço, data, horário e dados | Pedro Henrique |
| Localização, horários e contato | Robson |
| Rodapé e créditos IFMG | Anderson |

Divisão baseada no protótipo da página 6 do planejamento.

## 3. Organização do GitHub

Cada integrante trabalha em sua branch e nos seus componentes. Integrar por pull requests revisados pela equipe.

| Integrante     | Branch                        |
|----------------|-------------------------------|
| Anderson       | `feature/estrutura`           |
| Nathan         | `feature/institucional`       |
| Pedro Berçam   | `feature/servicos`            |
| Pedro Henrique | `feature/agendamento`         |
| Robson         | `feature/localizacao-contato` |

### Estrutura de pastas sugerida

    imperial-detail/
    ├── public/
    ├── src/
    │   ├── assets/       # Todos
    │   ├── components/   # Anderson
    │   ├── layouts/      # Anderson
    │   ├── pages/
    │   │   ├── home/       # Nathan
    │   │   ├── about/      # Nathan
    │   │   ├── services/   # Pedro Berçam
    │   │   ├── booking/    # Pedro Henrique
    │   │   ├── location/   # Robson
    │   │   └── contact/    # Robson
    │   ├── utils/        # Todos
    │   ├── App.jsx       # Anderson
    │   ├── main.jsx      # Anderson
    │   └── index.css     # Anderson
    ├── package.json
    └── README.md

## 4. Checklist de entrega

- [ ] Repositório e ambiente configurados — Anderson
- [ ] Página inicial e Sobre Nós — Nathan
- [ ] Catálogo dos cinco serviços — Pedro Berçam
- [ ] Agendamento via WhatsApp funcional — Pedro Henrique
- [ ] Localização e canais de contato — Robson
- [ ] Google Meu Negócio configurado — Robson
- [ ] Responsividade em todas as seções — Todos
- [ ] Protótipo desktop e mobile atualizado — Todos
- [ ] Testes de navegação e funcionalidades — Todos
- [ ] Documentação no README — Todos
- [ ] Publicação na Vercel — Anderson
- [ ] Demonstração ao cliente e apresentação — Todos

## 5. Resumo da divisão

| Integrante     | Responsabilidade principal              |
|----------------|-----------------------------------------|
| Anderson       | Arquitetura e infraestrutura            |
| Nathan         | Página inicial e institucional          |
| Pedro Berçam   | Catálogo de serviços                    |
| Pedro Henrique | Sistema de agendamento                  |
| Robson         | Localização, contato e presença digital |

## Orientações importantes

Todos devem participar da programação em JSX, estilização, lógica JavaScript, responsividade e testes dos próprios componentes.

O agendamento não possui backend: a data e o horário representam uma solicitação, cuja disponibilidade deve ser confirmada pelo proprietário via WhatsApp. A verificação do perfil comercial depende do proprietário e do Google.

A atribuição nominal é uma sugestão, pois o planejamento não especifica as habilidades individuais.

Fonte: Planejamento do Projeto — Imperial Detail, páginas 6 a 10, e proposta de divisão elaborada na conversa com ChatGPT.

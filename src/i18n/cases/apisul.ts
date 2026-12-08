import type { CaseData } from './types';

import img1 from '@assets/pd/apisul/01.webp';
import img2 from '@assets/pd/apisul/02.webp';
import img3 from '@assets/pd/apisul/03.webp';
import img5 from '@assets/pd/apisul/05.webp';
import img6 from '@assets/pd/apisul/06.webp';
import img7 from '@assets/pd/apisul/07.webp';
import img8 from '@assets/pd/apisul/08.webp';
import img9 from '@assets/pd/apisul/09.webp';
import img10 from '@assets/pd/apisul/10.webp';
import img11 from '@assets/pd/apisul/11.webp';
import img12 from '@assets/pd/apisul/12.webp';
import carrossel1 from '@assets/pd/apisul/carrossel1.webp';
import carrossel2 from '@assets/pd/apisul/carrossel2.webp';
import carrossel3 from '@assets/pd/apisul/carrossel3.webp';
import carrossel4 from '@assets/pd/apisul/carrossel4.webp';

export const apisul: CaseData = {
  meta: {
    segment: { pt: 'Transporte e Logística', en: 'Transport and Logistics' },
    client: 'Grupo Apisul',
    year: '2023',
    role: { pt: 'Pesquisa e Product Design', en: 'Research and Product Design' },
    description: {
      pt: 'Visão integrada para cinco soluções de seguros, risco e logística do Grupo Apisul, construída com pesquisa e validação com usuários e apresentada aos acionistas.',
      en: 'An integrated vision for five Grupo Apisul insurance, risk and logistics services, built on research and user validation and presented to shareholders.',
    },
    title: 'Plataforma Apisul',
    subtitle: {
      pt: 'Cinco soluções, ',
      en: 'Five services, ',
    },
    subtitleNoWrap: {
      pt: 'uma visão integrada.',
      en: 'one integrated vision.',
    },
    tools: ['Figma', 'Miro', 'Typeform', 'GA4'],
  },

  blocks: [
    {
      type: 'image',
      image: {
        src: img1,
        alt: {
          pt: 'Tela de gerenciamento de logística da plataforma Apisul, com a lista de veículos em formato de tabela e o menu de ordenação de uma coluna aberto.',
          en: 'Apisul logistics management screen showing the vehicle list as a table, with a column sorting menu open.',
        },
      },
    },

    // 02. Resumo do projeto
    {
      type: 'summary',
      heading: { pt: 'Resumo do projeto', en: 'Project summary' },
      items: [
        {
          label: { pt: 'Contexto', en: 'Context' },
          text: {
            pt: 'O Grupo Apisul tinha cinco soluções em plataformas separadas. Para o cliente, contratar e usar era complexo. Para a empresa, isso limitava a venda cruzada e dispersava os dados.',
            en: 'Grupo Apisul had five services on separate platforms. For customers, buying and using them was complex. For the business, it limited cross selling and scattered customer data.',
          },
        },
        {
          label: { pt: 'O que fiz', en: 'What I did' },
          text: {
            pt: 'Liderei o projeto do discovery à entrega da proposta aos acionistas. Conduzi a pesquisa em seis frentes, de executivos e usuários internos a transportadoras e fundadores de insurtechs, priorizei as plataformas mais críticas e desenhei a arquitetura e o protótipo da visão integrada, validado com usuários, para orientar a decisão.',
            en: 'I led the project from discovery to delivering the proposal to shareholders. I ran research on six fronts, from executives and internal users to carriers and insurtech founders, prioritised the most critical platforms and designed the architecture and prototype of the integrated vision, validated with users, to guide the decision.',
          },
        },
        {
          label: { pt: 'Resultado', en: 'Outcome' },
          text: {
            pt: 'O protótipo se tornou a base da decisão dos acionistas, que definiram dois projetos a partir dele: o novo Portal do Cliente e a modernização do ApisulLog e do Integra.',
            en: 'The prototype became the basis for the shareholders\' decision, and they defined two projects from it: the new Customer Portal and the modernisation of ApisulLog and Integra.',
          },
        },
      ],
      facts: [
        { value: '+10', label: { pt: 'transportadoras entrevistadas, de pequeno a grande porte', en: 'carriers interviewed, from small to large' } },
        { value: '5', label: { pt: 'soluções mapeadas e analisadas na pesquisa', en: 'services mapped and analysed in the research' } },
        { value: '3', label: { pt: 'sessões de validação, com equipes internas e uma transportadora cliente', en: 'validation sessions, with internal teams and a customer carrier' } },
      ],
    },

    {
      type: 'text',
      heading: { pt: 'O desafio', en: 'The challenge' },
      paragraphs: {
        pt: [
          'O Grupo Apisul oferece soluções em seguros, gerenciamento de risco, logística, meios de pagamento e sinistros. Cada uma está em uma plataforma diferente, o que torna mais complexas a contratação e a implantação e dispersa os dados dos clientes.',
          'Para a empresa, essa separação tinha dois custos. Ficava difícil oferecer uma nova solução a quem já era cliente de outra, o que limitava o cross sell e o upsell. E a contratação acontecia apenas pelo atendimento comercial, sem um canal digital que o complementasse para alcançar autônomos e oferecer às pequenas transportadoras uma solução mais direcionada ao seu porte.',
        ],
        en: [
          'Grupo Apisul offers insurance, risk management, logistics, payments and claims services. Each one runs on a separate platform, which makes purchasing and implementation more complex and scatters customer data.',
          'For the business, that separation had two costs. It was hard to offer a new service to someone already using another, which limited cross sell and upsell. And purchasing happened only through the sales team, with no digital channel to complement it, reach independent drivers and offer small carriers a solution better suited to their size.',
        ],
      },
    },
    {
      type: 'highlight',
      label: { pt: 'A pergunta que orientou o projeto', en: 'The question behind the project' },
      text: {
        pt: 'Como construir um ecossistema integrado que permitisse aos clientes contratar módulos de forma mais rápida e assertiva, em uma única plataforma?',
        en: 'How could we build an integrated ecosystem that lets customers purchase modules faster and more accurately, in a single platform?',
      },
    },

    // Processo
    {
      type: 'text',
      heading: { pt: 'Processo', en: 'Process' },
      paragraphs: {
        pt: [
          'Como o problema envolvia cinco produtos separados e públicos com necessidades muito diferentes, o projeto começou pelo entendimento do ecossistema, antes de qualquer proposta de solução. Abaixo, as cinco etapas e os métodos usados em cada uma. O processo não foi linear: houve idas e voltas entre as etapas sempre que a pesquisa ou a validação pediam.',
        ],
        en: [
          'With five separate products and audiences with very different needs, the project started by understanding the ecosystem before proposing any solution. Below are the five stages and the methods used in each. The process was not linear: we went back and forth between stages whenever research or validation called for it.',
        ],
      },
    },
    {
      type: 'process',
      stages: [
        {
          title: { pt: 'Empatia', en: 'Empathy' },
          methods: [
            { pt: 'Desk research e benchmark', en: 'Desk research and benchmark' },
            { pt: 'Entrevistas com executivos e time comercial', en: 'Interviews with executives and sales' },
            { pt: 'Entrevistas com áreas de negócio e usuários internos', en: 'Interviews with business areas and internal users' },
            { pt: 'Análise heurística', en: 'Heuristic analysis' },
            { pt: 'Entrevistas com transportadoras', en: 'Interviews with carriers' },
            { pt: 'Entrevistas com fundadores de insurtechs', en: 'Interviews with insurtech founders' },
            { pt: 'Shadowing', en: 'Shadowing' },
            { pt: 'Matriz CSD', en: 'CSD matrix' },
            { pt: 'Mapa do ecossistema', en: 'Ecosystem map' },
          ],
        },
        {
          title: { pt: 'Definição', en: 'Definition' },
          methods: [
            { pt: 'Proto personas', en: 'Proto personas' },
            { pt: 'Mapa de empatia', en: 'Empathy map' },
            { pt: 'Journey mapping', en: 'Journey mapping' },
            { pt: 'Service blueprint', en: 'Service blueprint' },
            { pt: 'How Might We e problem statement', en: 'How Might We and problem statement' },
          ],
        },
        {
          title: { pt: 'Ideação', en: 'Ideation' },
          methods: [
            { pt: 'Inception e feature mapping', en: 'Inception and feature mapping' },
            { pt: 'Priorização de features (MoSCoW)', en: 'Feature prioritisation (MoSCoW)' },
            { pt: 'Dados de uso (GA4)', en: 'Usage data (GA4)' },
          ],
        },
        {
          title: { pt: 'Prototipação e validação', en: 'Prototyping and validation' },
          methods: [
            { pt: 'Sitemap e user flow', en: 'Sitemap and user flow' },
            { pt: 'Sketches e wireframes', en: 'Sketches and wireframes' },
            { pt: 'Protótipo de baixa fidelidade', en: 'Low fidelity prototype' },
            { pt: 'Style guide', en: 'Style guide' },
            { pt: 'Protótipo de alta fidelidade', en: 'High fidelity prototype' },
            { pt: 'Validação com usuários internos', en: 'Validation with internal users' },
            { pt: 'Validação com transportadora cliente', en: 'Validation with a customer carrier' },
          ],
        },
        {
          title: { pt: 'Refino e resultado', en: 'Refinement and result' },
          methods: [
            { pt: 'Ajustes a partir da validação', en: 'Changes based on validation' },
            { pt: 'Roadmap', en: 'Roadmap' },
            { pt: 'Apresentação aos acionistas', en: 'Presentation to shareholders' },
          ],
        },
      ],
    },
    {
      type: 'steps',
      heading: { pt: 'Como a pesquisa foi feita', en: 'How the research was done' },
      intro: {
        pt: 'A pesquisa combinou entrevistas com quatro públicos, uma análise heurística e shadowing, indo do contexto do negócio ao uso real das plataformas.',
        en: 'The research combined interviews with four audiences, a heuristic review and shadowing, moving from business context to how the platforms were actually used.',
      },
      layout: 'grid',
      items: [
        {
          title: { pt: 'Executivos e time comercial', en: 'Executives and sales team' },
          text: {
            pt: 'Para entender a estratégia da empresa e a relação com os clientes.',
            en: "To understand the company's strategy and its relationship with customers.",
          },
        },
        {
          title: { pt: 'Áreas de negócio e usuários internos', en: 'Business areas and internal users' },
          text: {
            pt: 'Para entender como funcionava cada área de negócio (seguros, sinistros, logística, risco e meios de pagamento) e, depois, como essa visão era operada em cada plataforma. As áreas apresentaram seus desafios e oportunidades, e quem usava as plataformas no dia a dia mostrou onde o trabalho travava.',
            en: 'To understand how each business area worked (insurance, claims, logistics, risk and payments) and then how that vision was put into practice on each platform. The areas presented their challenges and opportunities, and the people who used the platforms every day showed where work got stuck.',
          },
        },
        {
          tag: { pt: 'Em paralelo', en: 'In parallel' },
          title: { pt: 'Análise heurística do ApisulLog', en: 'Heuristic review of ApisulLog' },
          text: {
            pt: 'Tomamos como base o ApisulLog, a plataforma com mais críticas de experiência e usabilidade. Como ela tinha muitas funcionalidades, analisamos apenas as mais usadas na operação, com um framework no Miro que cruzava cada heurística com cada tela.',
            en: 'We used ApisulLog as the basis, the platform with the most criticism on experience and usability. Since it had a great many features, we analysed only those most used by operations, with a framework in Miro that checked every heuristic against every screen.',
          },
        },
        {
          title: { pt: 'Transportadoras', en: 'Carriers' },
          text: {
            pt: 'Clientes de pequeno a grande porte. Os embarcadores não puderam ser entrevistados, e para eles partimos do conhecimento de operadores e coordenadores da Apisul.',
            en: 'Customers from small to large. Shippers could not be interviewed, so for them we drew on the knowledge of Apisul operators and coordinators.',
          },
        },
        {
          title: { pt: 'Fundadores de insurtechs', en: 'Insurtech founders' },
          text: {
            pt: 'Para buscar inspiração e referências de inovação no mercado com fundadores de insurtechs consagradas.',
            en: 'To find inspiration and examples of innovation in the market with founders of established insurtechs.',
          },
        },
        {
          title: { pt: 'Shadowing', en: 'Shadowing' },
          text: {
            pt: 'Acompanhei dois operadores para ver como usavam a plataforma Integra e como interagiam com os motoristas pelo WhatsApp.',
            en: 'I shadowed two operators to see how they used the Integra platform and dealt with drivers over WhatsApp.',
          },
        },
      ],
    },
    {
      type: 'insights',
      heading: { pt: 'O que a pesquisa mostrou', en: 'What the research showed' },
      intro: {
        pt: 'Entre os achados, dois diziam respeito diretamente aos clientes e ajudaram a definir o rumo do projeto: o acesso aos próprios dados e o uso desses dados para melhorar a operação.',
        en: 'Among the findings, two concerned customers directly and helped set the direction of the project: access to their own data, and using that data to improve their operation.',
      },
      items: [
        {
          title: {
            pt: 'Os clientes não encontravam todos os próprios dados nas plataformas',
            en: 'Customers could not find all their own data on the platforms',
          },
          text: {
            pt: 'Os clientes acompanhavam os dados da operação nas plataformas, mas dashboards, análises, apólices, boletos e relatórios não estavam disponíveis ali. Para obtê-los, esperavam envios mensais ou precisavam solicitar a informação toda vez que ela era necessária.',
            en: 'Customers could follow operational data on the platforms, but dashboards, analytics, policies, invoices and reports were not available there. To get them, they waited for monthly deliveries or had to request the information each time they needed it.',
          },
        },
        {
          title: {
            pt: 'Os clientes queriam ver os dados integrados e analisá-los',
            en: 'Customers wanted to see their data together and analyse it',
          },
          text: {
            pt: 'Os clientes que contratavam mais de uma solução da Apisul queriam ver essas informações integradas. Além de consultar os próprios dados, os clientes gostariam de cruzá-los e analisá-los para entender onde a operação podia melhorar e como reduzir custos, como os de combustível, atrasos e tempo de veículo parado.',
            en: 'Customers who used more than one Apisul solution wanted to see that information together. Beyond viewing their own data, customers wished to cross reference and analyse it to see where the operation could improve and how to cut costs, such as those from fuel, delays and vehicle downtime.',
          },
        },
      ],
    },
    {
      type: 'stats',
      heading: { pt: 'Leitura de mercado', en: 'Market view' },
      intro: {
        pt: 'Além da pesquisa com pessoas, fiz uma desk research com dados do segmento, tendências de tecnologia e benchmark dos concorrentes. Dois dados ajudaram a sustentar a proposta: o espaço para soluções baseadas em dados e a maturidade do mercado para a contratação digital.',
        en: 'Alongside the research with people, I ran desk research covering industry data, technology trends and competitor benchmarking. Two figures helped support the proposal: the room for data driven solutions and the market\'s readiness for digital purchasing.',
      },
      items: [
        {
          value: '5%',
          text: {
            pt: 'das empresas utilizam inteligência de dados nos negócios, o que abre espaço para a Apisul se destacar ao ajudar os clientes a reduzir custos e sinistros.',
            en: 'of companies apply data intelligence to their business, which creates room for Apisul to stand out by helping customers reduce costs and claims.',
          },
          source: { pt: 'TOTVS, via ABRALOG. Dado consultado em 2023.', en: 'TOTVS, via ABRALOG. Figure retrieved in 2023.' },
        },
        {
          value: { pt: '53,5%', en: '53.5%' },
          text: {
            pt: 'é o crescimento anual do mercado de insurtech, com previsão de atingir US$ 264,9 bilhões até 2032, o que mostra a maturidade do setor para soluções 100% digitais.',
            en: 'is the annual growth of the insurtech market, projected to reach USD 264.9 billion by 2032, which shows the sector is ready for fully digital solutions.',
          },
          source: { pt: 'Market Research Future. Projeção consultada em 2023.', en: 'Market Research Future. Projection retrieved in 2023.' },
        },
      ],
    },

    // Objetivos
    {
      type: 'steps',
      heading: { pt: 'Objetivos', en: 'Goals' },
      numbered: false,
      items: [
        {
          icon: 'layers',
          title: { pt: 'Promover a integração das soluções', en: 'Bring the products together' },
          text: {
            pt: 'Unificar produtos e serviços em uma plataforma com segmentação de uso conforme o comportamento do cliente, para que a contratação parta da necessidade e não da estrutura interna da empresa.',
            en: "Consolidate products and services into a single platform organised around customer behaviour, so that purchasing decisions start from a business need rather than from the company's internal structure.",
          },
        },
        {
          icon: 'layout',
          title: {
            pt: 'Modernizar a interface e padronizar os componentes',
            en: 'Modernise the interface and standardise components',
          },
          text: {
            pt: 'Padronizar componentes e interface para dar consistência e escala à solução.',
            en: 'Establish a shared component set across the products, giving the solution the consistency required to scale.',
          },
        },
        {
          icon: 'user-check',
          title: { pt: 'Ampliar a autonomia do cliente', en: 'Give customers more autonomy' },
          text: {
            pt: 'Permitir que o cliente gerisse a própria operação de forma independente, incluindo a implantação de dados e a contratação automatizada via site, o que abria caminho para atender autônomos e pequenas transportadoras com uma jornada digital, complementar ao atendimento comercial.',
            en: 'Enable customers to manage their own operation independently, including uploading their own data and purchasing online. This also created a path to serve independent drivers and small carriers through a digital journey that complements the sales team.',
          },
        },
      ],
    },

    {
      type: 'decisions',
      heading: { pt: 'Decisões do projeto', en: 'Project decisions' },
      items: [
        {
          title: { pt: 'Um protótipo para apoiar uma decisão', en: 'A prototype to support a decision' },
          paragraphs: {
            pt: [
              'Unificar as cinco soluções em uma única plataforma era uma decisão de grande porte: envolvia muitas regras de negócio, um esforço e um investimento significativos e uma mudança brusca no modelo de negócio. Em vez de partir direto para a construção, o projeto buscava tornar a proposta visível, para que os acionistas pudessem avaliá-la antes de investir.',
              'Esse objetivo definiu o nível de acabamento do protótipo e o que precisava ser validado antes da apresentação. Também definiu o formato da entrega: além do protótipo, preparei um relatório completo da pesquisa, uma versão executiva e o pitch deck, e apresentei a proposta aos acionistas em reunião.',
            ],
            en: [
              'Unifying the five services into a single platform was a major decision: it involved many business rules, significant effort and investment, and an abrupt change to the business model. Rather than moving straight to building it, the project set out to make the proposal visible, so the shareholders could assess it before investing.',
              'That goal set the level of finish of the prototype and what needed to be validated before the presentation. It also shaped the deliverable: alongside the prototype, I prepared a full research report, an executive version and the pitch deck, and presented the proposal to the shareholders in a meeting.',
            ],
          },
        },
        {
          title: { pt: 'Uma arquitetura organizada pelo que o cliente gerencia', en: 'An architecture organised around what the customer manages' },
          paragraphs: {
            pt: [
              'Nas sessões presenciais de inception com o cliente, dedicadas a debater funcionalidades e ideias, surgiu a proposta de organizar a plataforma por aquilo a que cada solução se destina, ou seja, veículos, cargas e pessoas, e não pelo nome dos produtos, como seguros, gerenciamento de risco e logística.',
              'Com isso, o cliente encontra o que precisa a partir do que gerencia na própria operação. Essa lógica foi aplicada à arquitetura de informação do protótipo: ao menu e à organização das telas.',
            ],
            en: [
              'In the in person inception sessions with the client, dedicated to discussing features and ideas, the proposal emerged to organise the platform around what each service is for, namely vehicles, cargo and people, rather than around product names such as insurance, risk management and logistics.',
              "Customers find what they need starting from what they manage in their own operation. This logic was applied to the prototype's information architecture: the menu and the organisation of the screens.",
            ],
          },
        },
        {
          title: { pt: 'Escolher o que prototipar', en: 'Choosing what to prototype' },
          paragraphs: {
            pt: [
              'Foi a decisão mais difícil do projeto. Cada uma das cinco soluções tinha dificuldades e oportunidades próprias, levantadas nos encontros com as áreas, e não havia prazo para prototipar tudo.',
              'O primeiro filtro veio do cliente: como os seguros já eram o carro chefe da Apisul, a intenção era fortalecer o ApisulLog e o Integra como produtos com valor próprio. A pesquisa reforçou essa direção: eram as duas plataformas que mais recebiam críticas de experiência e usabilidade.',
              'Para escolher as funcionalidades, cruzei os achados com os dados de uso do Google Analytics e prototipamos as mais acessadas. Para um material que precisava convencer, profundidade em poucas telas valia mais que cobertura superficial de muitas.',
            ],
            en: [
              'This was the hardest decision in the project. Each of the five services had its own difficulties and opportunities, raised in the sessions with each area, and there was no time to prototype everything.',
              'The first filter came from the client: insurance was already the core business, so the aim was to strengthen ApisulLog and Integra as products in their own right. The research reinforced that direction: these were the two platforms drawing the most criticism on experience and usability.',
              'To choose the features, I cross referenced the findings against Google Analytics usage data and we prototyped the most accessed ones. For material intended to support a decision, depth across a few screens carried more weight than broad but shallow coverage.',
            ],
          },
        },
      ],
    },

    // 06. Solução
    {
      type: 'screens',
      heading: { pt: 'A solução', en: 'The solution' },
      intro: {
        pt: 'As telas estão organizadas pelas frentes do protótipo. Duas delas, a contratação online e a central de ajuda, não estavam previstas no início e surgiram durante a pesquisa.',
        en: 'The screens are grouped by the areas of the prototype. Two of them, online purchase and the help centre, were not planned at the start and emerged during the research.',
      },
      groups: [
        {
          label: { pt: 'Contratação online', en: 'Online purchase' },
          text: {
            pt: 'Uma jornada digital de contratação, pensada para autônomos e pequenas transportadoras, como canal complementar ao atendimento comercial. Surgiu das entrevistas com fundadores de insurtechs e dos dados de mercado, que apontavam para a contratação digital sem intermediação.',
            en: 'A digital purchase journey designed for independent drivers and small carriers, as a channel that complements the sales team. It came from the insurtech interviews and the market data, both pointing toward digital purchasing without intermediaries.',
          },
          screens: [
            {
              image: {
                src: img2,
                alt: {
                  pt: 'Formulário de cotação de seguro de veículos no site da Apisul, dividido em etapas: dados operacionais, rotas percorridas, dados da frota, condições do segurado e DDRs.',
                  en: 'Vehicle insurance quote form on the Apisul website, split into steps: operational data, routes, fleet data, insured conditions and DDRs.',
                },
              },
              title: { pt: 'Cotação em etapas', en: 'Quote in steps' },
            },
            {
              image: {
                src: img3,
                alt: {
                  pt: 'Duas telas da conclusão da cotação: a escolha da forma de pagamento com os dados do cartão e o resumo com o valor mensal e o botão para contratar.',
                  en: 'Two screens from the end of the quote: choosing the payment option with card details, and the summary with the monthly price and a button to buy.',
                },
              },
              title: { pt: 'Pagamento e resumo da cotação', en: 'Payment and quote summary' },
            },
          ],
        },
        {
          label: { pt: 'Implantação pelo próprio cliente', en: 'Self service onboarding' },
          text: {
            pt: 'Parte do objetivo de ampliar a autonomia: o cliente cadastra os próprios dados, sem depender da equipe da Apisul.',
            en: 'Part of the goal of giving customers more autonomy: they register their own data without depending on the Apisul team.',
          },
          layout: 'two',
          screens: [
            {
              image: {
                src: img5,
                alt: {
                  pt: 'Estado inicial da plataforma, com ilustração e orientação para fazer os primeiros cadastros.',
                  en: 'Initial state of the platform, with an illustration and guidance for the first records.',
                },
              },
              title: { pt: 'Primeiro acesso', en: 'First access' },
              caption: {
                pt: 'Na primeira entrada, a plataforma orienta o próprio cliente a fazer os cadastros iniciais.',
                en: 'On first access, the platform guides customers to set up their initial records themselves.',
              },
            },
            {
              image: {
                src: img6,
                alt: {
                  pt: 'Formulários de cadastro de informações de carga e de pessoas, organizados em etapas.',
                  en: 'Registration forms for cargo and people information, organised in steps.',
                },
              },
              title: { pt: 'Cadastro de cargas e pessoas', en: 'Cargo and people records' },
              caption: {
                pt: 'O cliente cadastra cargas e pessoas sozinho, sem depender da equipe da Apisul, como previa o objetivo de ampliar a autonomia.',
                en: 'Customers register cargo and people on their own, without relying on the Apisul team, as the goal of greater autonomy required.',
              },
            },
          ],
        },
        {
          label: { pt: 'Gestão da operação', en: 'Managing the operation' },
          text: {
            pt: 'O dia a dia de quem gerencia risco e logística: muita informação na tela, com filtros, mapas e acompanhamento em tempo real.',
            en: 'The daily work of risk and logistics management: dense screens with filters, maps and real time tracking.',
          },
          layout: 'two',
          screens: [
            {
              wide: true,
              image: {
                src: img8,
                alt: {
                  pt: 'Comparação entre o sistema atual e a proposta de solução na visão do operador de gerenciamento de risco.',
                  en: 'Comparison between the current system and the proposed solution from the risk management operator view.',
                },
              },
              title: { pt: 'Antes e depois na visão do operador de risco', en: 'Before and after for the risk operator' },
              caption: {
                pt: 'A interface atual, acima, e a proposta, abaixo, construída sobre o Style Guide. A análise heurística do ApisulLog expôs a falta de padronização de componentes e uma interface defasada em relação ao mercado.',
                en: 'The current interface, above, and the proposal, below, built on the style guide. The heuristic review of ApisulLog exposed a lack of shared components and an interface well behind current market standards.',
              },
            },
            {
              image: {
                src: img7,
                alt: {
                  pt: 'Tela de início rápido da plataforma, com atalhos para iniciar viagem, acessar tutoriais e acompanhar viagens.',
                  en: 'Quick start screen with shortcuts to start a trip, open tutorials and track trips.',
                },
              },
              title: { pt: 'Tela inicial com início rápido', en: 'Home screen with quick start' },
              caption: {
                pt: 'Atalhos para iniciar uma viagem, acessar os tutoriais da plataforma e acompanhar as viagens em andamento.',
                en: 'Shortcuts to start a trip, open the platform tutorials and track trips in progress.',
              },
            },
            {
              image: {
                src: img9,
                alt: {
                  pt: 'Acompanhamento de uma ocorrência com mapa da rota, cronômetro e o workflow de atendimento.',
                  en: 'Tracking an incident with a route map, a timer and the response workflow.',
                },
              },
              title: { pt: 'Gerenciamento de risco: workflow de ocorrências', en: 'Risk management: incident workflow' },
              caption: {
                pt: 'Na aba da operação, o operador acompanha cada ocorrência com o mapa da rota, um cronômetro e as etapas do workflow de atendimento.',
                en: 'In the operations tab, the operator follows each incident with the route map, a timer and the steps of the response workflow.',
              },
            },
            {
              image: {
                src: img10,
                alt: {
                  pt: 'Mapa com a posição dos veículos e a lista de veículos logo abaixo.',
                  en: 'Map with vehicle positions and the vehicle list below it.',
                },
              },
              title: { pt: 'Visão logística com mapa', en: 'Logistics view with map' },
              caption: {
                pt: 'A posição dos veículos no mapa, com a lista da frota logo abaixo, para acompanhar a operação em tempo real.',
                en: 'Vehicle positions on the map, with the fleet list right below, to follow the operation in real time.',
              },
            },
            {
              image: {
                src: img11,
                alt: {
                  pt: 'Painel de notificações aberto ao lado da lista de bases e viagens.',
                  en: 'Notifications panel open beside the list of bases and trips.',
                },
              },
              title: { pt: 'Notificações', en: 'Notifications' },
            },
          ],
        },
        {
          label: { pt: 'Central de ajuda', en: 'Help centre' },
          text: {
            pt: 'Um lugar para o cliente consultar informações sozinho. Surgiu das conversas com o time comercial, que recebia muitas dúvidas pontuais dos clientes por WhatsApp e e-mail.',
            en: 'A place for customers to find information on their own. It came from conversations with the sales team, who received many one off questions from customers over WhatsApp and email.',
          },
          screens: [
            {
              image: {
                src: img12,
                alt: {
                  pt: 'Central de ajuda aberta ao lado da tela de gerenciamento de risco, com busca e tópicos de suporte.',
                  en: 'Help centre open beside the risk management screen, with search and support topics.',
                },
              },
              title: { pt: 'Dicas e apoio dentro da plataforma', en: 'Tips and support inside the platform' },
            },
          ],
        },
      ],
    },
    {
      type: 'carousel',
      images: [
        {
          src: carrossel1,
          alt: {
            pt: 'Tela da plataforma Apisul com a visão consolidada da operação.',
            en: 'Apisul platform screen showing a consolidated view of the operation.',
          },
        },
        {
          src: carrossel2,
          alt: {
            pt: 'Detalhe da interface com os componentes padronizados do Style Guide.',
            en: 'Interface detail showing the standardised components from the style guide.',
          },
        },
        {
          src: carrossel3,
          alt: {
            pt: 'Tela do fluxo de contratação online.',
            en: 'Screen from the online purchase flow.',
          },
        },
        {
          src: carrossel4,
          alt: {
            pt: 'Detalhe da central de ajuda dentro da plataforma.',
            en: 'Detail of the help centre inside the platform.',
          },
        },
      ],
    },

    {
      type: 'cards',
      heading: { pt: 'Validação', en: 'Validation' },
      intro: {
        pt: 'Antes da apresentação aos acionistas, mostrei o protótipo em duas sessões com funcionários da Apisul e em uma validação breve com uma transportadora cliente, para confirmar que a demanda por controles centralizados e interface moderna existia de fato. O retorno foi positivo nos três momentos.',
        en: 'Before the shareholder presentation, I showed the prototype in two sessions with Apisul employees and in a short validation with a customer carrier, to confirm that the demand for centralised controls and a modern interface was real. Feedback was positive in all three.',
      },
      items: [
        {
          label: { pt: 'Operação, 3 pessoas', en: 'Operations, 3 people' },
          text: {
            pt: 'Destacou ter tudo em um único lugar, sem precisar alternar entre sistemas e abas, um problema do dia a dia.',
            en: 'Valued having everything in one place, without switching between systems and tabs, a daily problem for them.',
          },
        },
        {
          label: { pt: 'Logística, 2 coordenadores', en: 'Logistics, 2 coordinators' },
          text: {
            pt: 'Destacou a interface mais moderna e consistente.',
            en: 'Valued the more modern and consistent interface.',
          },
        },
        {
          label: { pt: 'Transportadora cliente', en: 'Customer carrier' },
          text: {
            pt: 'Valorizou a centralização dos dados.',
            en: 'Valued having its data centralised.',
          },
        },
      ],
    },

    {
      type: 'outcome',
      heading: { pt: 'Resultados', en: 'Results' },
      intro: {
        pt: 'A entrega deste projeto foi estratégica. A pesquisa, o protótipo e o Style Guide formaram uma visão consolidada da modernização dos produtos digitais da Apisul, apresentada aos acionistas. Dela saíram dois desdobramentos.',
        en: "The delivery here was strategic rather than technical. The research, the prototype and the style guide formed a consolidated view of how to modernise Apisul's digital products, presented to shareholders. Two initiatives came out of it.",
      },
      flow: [
        { pt: 'Pesquisa e protótipo', en: 'Research and prototype' },
        { pt: 'Visão apresentada aos acionistas', en: 'Vision presented to shareholders' },
        { pt: 'Dois desdobramentos', en: 'Two initiatives' },
      ],
      items: [
        {
          tag: { pt: 'Produto novo', en: 'New product' },
          title: { pt: 'Portal do Cliente', en: 'Customer Portal' },
          text: {
            pt: 'Nasceu de um achado das entrevistas que conduzi, sobre a dificuldade de acesso dos clientes aos próprios dados. Atuei como product designer principal, com um desenvolvedor de uma consultoria parceira, um PO da Apisul e orientação do PM. O produto entrou em desenvolvimento no final de 2024 e, quando saí da Apisul, antes do lançamento, deixei como entrega o desenho do produto, a definição dos dados de cada solução e a área administrativa.',
            en: "It grew out of a finding from the interviews I ran, about customers' restricted access to their own data. I was the lead product designer, working with a developer from a partner consultancy, a product owner at Apisul and guidance from the product manager. Development began in late 2024, and when I left Apisul before launch, my handover included the product design, the definition of each service's data and the admin area.",
          },
        },
        {
          tag: { pt: 'Evolução de produto', en: 'Product evolution' },
          title: { pt: 'Modernização do ApisulLog e do Integra', en: 'Modernising ApisulLog and Integra' },
          text: {
            pt: 'A modernização ficou a cargo de uma empresa de tecnologia parceira, e eu segui no projeto como product designer do lado da Apisul. Revisei as entregas de design junto com a equipe parceira e pesquisei como o mercado vinha aplicando inteligência artificial no segmento, um levantamento que serviu para mapear novas funcionalidades possíveis para o ApisulLog.',
            en: 'The modernisation was carried out by a partner technology company, and I stayed on the project as product designer on the Apisul side. I reviewed design deliverables with the partner team and researched how the market was applying artificial intelligence in the sector, a study used to map potential new features for ApisulLog.',
          },
        },
      ],
    },

    {
      type: 'simple',
      heading: { pt: 'A Equipe', en: 'The team' },
      items: [
        {
          pt: 'Aron Krause Litvin (Inovação e Design Estratégico, relacionamento com o cliente)',
          en: 'Aron Krause Litvin (Innovation and Strategic Design, client relationship)',
        },
        {
          pt: 'Gabriela Dall’Agnol (Liderança do projeto, pesquisa e Product Design)',
          en: 'Gabriela Dall’Agnol (Project lead, research and Product Design)',
        },
        {
          pt: 'Stéphanie Gonzaga (Designer)',
          en: 'Stéphanie Gonzaga (Designer)',
        },
      ],
    },
  ],
};
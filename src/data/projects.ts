import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    title: "Busca CEP",
    slug: "busca-cep",
    summary:
      "Aplicação Full Stack para consulta de endereços brasileiros por CEP, desenvolvida com Java, Spring Boot e Next.js, integrando uma API REST própria ao serviço ViaCEP.",
    description:
      "O frontend foi construído com Next.js 16 (Pages Router), React 19 e TypeScript, estilizado com Tailwind CSS. A interface é responsiva, exibe estados de carregamento e erro, e consome a API própria via variável de ambiente NEXT_PUBLIC_API_BASE_URL.\n\nO backend é uma API REST em Java 21 com Spring Boot 3.5.16 e Maven. O endpoint GET /api/cep/{cep} recebe CEP com ou sem hífen, valida 8 dígitos, normaliza e consulta o ViaCEP. A arquitetura segue separação de responsabilidades: CepController → CepService → {CepValidator, ViaCepClient} → ViaCEP externo.\n\nValidação, integração e tratamento de erros são centralizados: CepValidator garante formato; ViaCepClient encapsula a chamada HTTP e mapeia respostas; GlobalExceptionHandler converte exceções em ErrorResponse padronizado com códigos HTTP adequados (400 CEP inválido, 404 não encontrado, 502 falha externa).\n\nO projeto demonstra integração Full Stack real com testes automatizados em ambas as camadas: 62 testes no backend (JUnit 5 + Spring Boot Test) e 9 no frontend (Jest), todos passando. O frontend foi publicado na Vercel e o backend, no Render.",
    problem:
      "Consultar endereços por CEP é uma necessidade recorrente em formulários e sistemas brasileiros, mas integrar o ViaCEP diretamente no frontend expõe a dependência externa, dificulta validação consistente e torna o tratamento de erros disperso. Equipes repetem a mesma lógica de normalização, chamada HTTP e mapeamento de resposta em cada novo projeto, sem padronização de contratos de erro nem cobertura de testes.",
    solution:
      "Criar uma API REST própria (GET /api/cep/{cep}) que encapsula a integração com o ViaCEP, padroniza validação de entrada, normalização de CEP (com/sem hífen), mapeamento de resposta (EnderecoResponse) e erros (ErrorResponse com códigos HTTP semânticos). O frontend consome essa API própria, isolando a dependência externa e ganhando contrato estável, testável e reutilizável.",
    audience:
      "Desenvolvedores Full Stack que precisam integrar consulta de CEP em aplicações brasileiras e buscam um padrão reutilizável de API própria + frontend desacoplado, com validação, tratamento de erros e testes automatizados.",
    features: [
      "Consulta de endereço por CEP (8 dígitos)",
      "Aceita CEP com ou sem hífen (ex.: 01310-100 ou 01310100)",
      "Normalização automática do CEP antes da consulta",
      "Integração com API ViaCEP via cliente HTTP dedicado",
      "Endpoint REST GET /api/cep/{cep} com contrato estável",
      "Validação de formato: 400 para CEP inválido",
      "Resposta 404 quando CEP não encontrado no ViaCEP",
      "Resposta 502 quando falha na comunicação com ViaCEP",
      "DTOs tipados: EnderecoResponse e ErrorResponse",
      "Tratamento global de exceções (GlobalExceptionHandler)",
      "Configuração de URLs por ambiente (application.yml / application-prod.yml e NEXT_PUBLIC_API_BASE_URL)",
      "Interface responsiva com estados de carregamento e erro",
      "Demo na Vercel com API hospedada no Render",
    ],
    benefits: [
      "Encapsula dependência externa (ViaCEP) atrás de API própria",
      "Contrato de erro padronizado com códigos HTTP semânticos",
      "Validação e normalização centralizadas no backend",
      "Separação clara de responsabilidades (Controller, Service, Validator, Client)",
      "Testes automatizados em ambas as camadas (62 backend + 9 frontend)",
      "Configuração por ambiente sem código duplicado",
      "CORS configurado para consumo seguro pelo frontend",
      "Deploy em plataformas diferentes (Render + Vercel) com variáveis de ambiente",
    ],
    architecture:
      "CepController (REST endpoint)\n  └─> CepService (orquestração)\n        ├─> CepValidator (validação 8 dígitos, normalização)\n        └─> ViaCepClient (HTTP client → ViaCEP)\n              └─> Mapeia para EnderecoResponse / ErrorResponse\n\nGlobalExceptionHandler intercepta exceções e retorna ErrorResponse com status HTTP apropriado.\n\nCorsConfig libera origem do frontend.\n\nConfiguração por perfil: application.yml (local) / application-prod.yml (Render).\nFrontend: NEXT_PUBLIC_API_BASE_URL aponta para URL do backend no ambiente.",
    highlights: [
      "DTOs tipados (EnderecoResponse, ErrorResponse) garantem contrato estável entre backend e frontend",
      "Tratamento global de exceções (@ControllerAdvice) converte falhas em respostas HTTP semânticas (400/404/502)",
      "Separação de responsabilidades: Controller (HTTP), Service (regras), Validator (entrada), Client (integração externa)",
      "CORS configurado programaticamente (CorsConfig) para origem do frontend em produção",
      "URLs da API ViaCEP externalizadas por perfil Spring (application.yml / application-prod.yml)",
      "Frontend consome API própria via NEXT_PUBLIC_API_BASE_URL (incorporada ao build do frontend)",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "APIs REST",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Docker",
      "Vercel",
      "Git",
      "GitHub",
    ],
    status: "concluído",
    role: "Desenvolvedor Full Stack (backend + frontend + infra + testes)",
    github: "https://github.com/diegovieiradv/project-busca-cep",
    demo: "https://project-busca-cep.vercel.app",
    images: ["/projects/busca-cep.png"],
    featured: true,
    category: "Full stack",
    date: "2026",
    tests: [
      "Backend: 62 testes (JUnit 5 + Spring Boot Test) — validação, service, client, controller, exception handler",
      "Frontend: 9 testes (Jest + React Testing Library) — renderização, estados, integração com API mockada",
      "Todos os testes executados com sucesso (BUILD SUCCESS / PASS)",
    ],
  },
  {
    title: "Sentinel",
    slug: "sentinel",
    summary:
      "Plataforma Full Stack de observabilidade e monitoramento de serviços HTTP, desenvolvida para acompanhar disponibilidade, registrar verificações, configurar alertas e gerenciar incidentes em um ambiente organizado por usuários, organizações e projetos.",
    description:
      "O Sentinel é uma plataforma web de observabilidade desenvolvida para centralizar o monitoramento operacional de serviços e aplicações. O sistema permite organizar recursos por organizações e projetos, cadastrar serviços, configurar monitores HTTP e acompanhar o estado operacional dos recursos monitorados. As verificações são executadas periodicamente, permitindo registrar resultados, consultar históricos e acompanhar indicadores de disponibilidade. A plataforma também possui mecanismos de configuração e avaliação de regras de alerta, acompanhamento de alertas disparados e gerenciamento de incidentes com histórico de eventos. O Sentinel foi desenvolvido utilizando Next.js e React no frontend, Java com Spring Boot no backend e PostgreSQL para persistência dos dados. O projeto incorpora autenticação JWT, controle de acesso por papéis, isolamento de dados entre organizações, arquitetura modular e testes automatizados. O MVP funcional foi desenvolvido e publicado utilizando Vercel, Render e Neon.",
    problem:
      "Aplicações e serviços podem apresentar falhas, indisponibilidade ou degradação sem que seus responsáveis percebam imediatamente. Quando o monitoramento depende de verificações manuais ou informações distribuídas entre diferentes ferramentas, identificar problemas e acompanhar sua evolução torna-se mais difícil. A ausência de um histórico centralizado também dificulta a análise de ocorrências e o gerenciamento de incidentes. O Sentinel foi desenvolvido para reunir essas informações em uma plataforma única e facilitar o acompanhamento operacional dos serviços.",
    solution:
      "O Sentinel centraliza o monitoramento de serviços HTTP em uma aplicação web. A plataforma permite configurar verificações periódicas, registrar resultados, acompanhar indicadores de disponibilidade e consultar históricos. Os usuários também podem configurar regras de alerta para identificar condições operacionais e acompanhar incidentes relacionados aos serviços monitorados. A organização por empresas, projetos e serviços facilita a separação dos recursos, enquanto o controle de acesso por papéis permite administrar diferentes níveis de permissão. Com isso, o Sentinel reúne monitoramento, alertas e gerenciamento de incidentes em um mesmo ambiente.",
    audience:
      "Para equipes de operação e de desenvolvimento que mantêm serviços em uso contínuo e precisam enxergar, em um lugar só, o que está saudável e o que precisa de atenção.",
    features: [
      "Autenticação e gerenciamento de usuários com JWT",
      "Organização multi-tenant com controle de acesso ADMIN, OPERATOR e VIEWER",
      "Gerenciamento de projetos para organização de recursos",
      "Cadastro e acompanhamento de serviços HTTP",
      "Monitoramento HTTP com verificações periódicas",
      "Histórico completo das verificações realizadas",
      "Indicadores de disponibilidade dos serviços monitorados",
      "Configuração de regras de alerta para identificação de problemas operacionais",
      "Acompanhamento dos estados de alerta, incluindo disparo e resolução",
      "Registro, acompanhamento e histórico de eventos relacionados a incidentes",
      "Automação de incidentes a partir de regras e alertas configurados",
    ],
    benefits: [
      "Centralização do monitoramento de serviços HTTP",
      "Organização dos recursos por organizações e projetos",
      "Execução automatizada de verificações periódicas",
      "Histórico de disponibilidade e resultados das verificações",
      "Configuração de regras de alerta para condições operacionais",
      "Acompanhamento de incidentes com histórico de eventos",
      "Controle de acesso por papéis com isolamento de dados",
      "Arquitetura modular com separação de responsabilidades",
      "Interface web para acompanhamento operacional",
    ],
    roadmap: [
      "Mapear o ciclo de vida de um incidente, da detecção ao encerramento",
      "Levantar o que precisa ser observado em cada serviço",
      "Estruturar o registro de eventos e a origem dos alertas",
      "Desenhar o histórico de incidentes e os critérios de severidade",
    ],
    architecture:
      "O Sentinel utiliza uma arquitetura Full Stack baseada em um monólito modular.\n\nO frontend foi desenvolvido com Next.js, React e TypeScript.\n\nO backend utiliza Java 21, Spring Boot 4.1.1, Spring Security e Spring Data JPA.\n\nA comunicação entre frontend e backend acontece por meio de uma API REST.\n\nO PostgreSQL é responsável pela persistência dos dados, enquanto o Flyway gerencia as migrações versionadas do banco.\n\nO backend possui módulos responsáveis por autenticação, organizações, projetos, serviços, monitoramento, alertas e incidentes.\n\nUm agendador executa verificações HTTP e registra os resultados utilizados no acompanhamento operacional.\n\n### Fluxo principal\n\nUsuário → Next.js → API REST → Spring Boot → PostgreSQL\n\n### Fluxo de monitoramento\n\nAgendador → Verificações HTTP → Histórico → Estado operacional → Alertas → Incidentes\n\nEm produção, o frontend está publicado na Vercel, o backend no Render e o banco PostgreSQL no Neon.\n\nNão classificar o Sentinel como arquitetura de microserviços.",
    security: [
      "Autenticação baseada em JWT.",
      "Refresh tokens com rotação.",
      "Proteção de senhas com BCrypt.",
      "Proteção CSRF.",
      "Configuração de CORS.",
      "Controle de acesso por papéis.",
      "Isolamento de dados entre organizações.",
      "Rate limiting.",
      "Proteção contra SSRF na configuração de monitores HTTP.",
    ],
    statusDetails: [
      "CONCLUÍDO",
      "O Sentinel possui um MVP funcional publicado.",
      "O cadastro e o login foram validados no ambiente hospedado.",
      "A homologação integral dos módulos de monitoramento, alertas e incidentes em produção ainda não foi confirmada.",
      "A hospedagem gratuita pode suspender temporariamente o backend após períodos de inatividade.",
      "Não afirmar que o sistema oferece monitoramento contínuo garantido 24 horas por dia.",
      "Não apresentar funcionalidades futuras como já implementadas.",
    ],
    challenges: [
      "Estruturar um backend modular para diferentes domínios.",
      "Implementar isolamento de dados em ambiente multi-tenant.",
      "Integrar autenticação JWT e controle de permissões.",
      "Executar verificações HTTP periódicas com mecanismos de proteção.",
      "Integrar monitoramento, alertas e incidentes.",
      "Organizar testes automatizados e infraestrutura de publicação.",
    ],
    learnings: [
      "Desenvolvimento Full Stack com Java, Spring Boot, Next.js e React.",
      "Organização de uma arquitetura modular.",
      "Desenvolvimento e integração de APIs REST.",
      "Modelagem e persistência com PostgreSQL.",
      "Autenticação e autorização.",
      "Implementação de verificações HTTP automatizadas.",
      "Testes automatizados de diferentes níveis.",
      "Publicação de aplicações Full Stack.",
    ],
    tests: [
      "867 testes de backend aprovados.",
      "207 testes de frontend aprovados.",
      "14 testes E2E aprovados.",
      "Total documentado naquele checkpoint: 1.088 testes.",
      "Uma etapa posterior registrou 217 testes aprovados em uma validação diferente.",
      "Não somar os dois resultados.",
      "Não apresentar esses números como contagem definitiva da versão publicada.",
      "As ferramentas utilizadas incluem Vitest, Playwright e Testcontainers.",
    ],
    technologies: [
      "Java 21",
      "Spring Boot 4.1.1",
      "Next.js 16.3.6",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "PostgreSQL",
      "Flyway",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "Vercel",
      "Render",
      "Neon",
      "Vitest",
      "Playwright",
      "Testcontainers",
    ],
    status: "concluído",
    images: [
      "/projects/sentinel/login-cadastro.png",
      "/projects/sentinel/dashboard.png",
      "/projects/sentinel/tela-principal.png",
    ],
    imageCaptions: [
      "Autenticação e acesso",
      "Dashboard do Sentinel",
      "Visão principal da plataforma",
    ],
    github: "https://github.com/diegovieiradv/project-sentinel",
    demo: "https://project-sentinel-kohl.vercel.app",
    featured: true,
    category: "Back-end",
  },
  {
    title: "TechMind",
    slug: "techmind",
    summary:
      "Projeto em equipe do hackathon ONE / No Country para classificar conteúdo técnico e consultar uma base de conhecimento.",
    description:
      "O TechMind recebe conteúdo técnico e retorna uma categoria com uma estimativa de confiança. O monorepo da equipe integra uma interface React, uma API Spring Boot, um serviço de classificação em Python/FastAPI e persistência em PostgreSQL. O Docker Compose documentado pela equipe organiza a execução local.\n\nMinhas contribuições se concentraram na interface e na integração da base de conhecimento com a API, incluindo a filtragem de resultados por confiança e ajustes de experiência em telas menores.",
    highlights: [
      "Projeto em equipe com front-end, back-end e serviço de classificação separados",
      "Integração da base de conhecimento com o backend",
      "Filtros de confiança, temas claro e escuro e ajustes mobile na interface",
    ],
    technologies: ["React", "Java", "Spring Boot", "Python", "FastAPI", "PostgreSQL", "Docker"],
    status: "concluído",
    role: "Contribuição full stack em equipe, com foco em interface e integração",
    github: "https://github.com/No-Country-simulation/G9-BR-Team-13",
    images: ["/projects/techmind.svg"],
    date: "2026",
    featured: true,
    category: "Full stack",
  },
  {
    title: "Prisma Gestão",
    slug: "metric-flow",
    summary:
      "Plataforma de gestão comercial para empresas acompanharem vendas, metas e desempenho de equipes em um só lugar.",
    description:
      "Prisma Gestão é uma plataforma web de inteligência comercial para empresas que precisam transformar dados de vendas em decisões. A proposta é reunir faturamento, volume de vendas, ticket médio e evolução das metas em painéis, com filtros por período e por equipe.\n\nO projeto está em desenvolvimento, com a base técnica iniciada. A primeira versão prevê registro manual de vendas, importação de CSV com validação e relatórios essenciais. O acesso será organizado por perfil: administradores gerenciam a operação da empresa, gestores acompanham suas equipes e vendedores consultam os próprios resultados.",
    problem:
      "Quando vendas e metas ficam espalhadas em planilhas e relatórios, a equipe demora a perceber desvios e gasta tempo cruzando dados antes de decidir.",
    solution:
      "Centralizar registros, metas e indicadores em um painel comercial, com dados separados por empresa e visibilidade definida pelo perfil de cada usuário.",
    audience:
      "Administradores, gestores comerciais e vendedores que precisam acompanhar resultados sem depender de relatórios manuais.",
    features: [
      "Previsto: painel com faturamento, volume de vendas e ticket médio",
      "Previsto: acompanhamento de metas e desempenho por equipe e vendedor",
      "Previsto: registro manual de vendas e importação de CSV com validação",
      "Previsto: relatórios comerciais com filtros por período",
      "Previsto: acesso por perfil e separação de dados entre empresas",
    ],
    benefits: [
      "Identificar desvios de meta antes do fechamento do período",
      "Reduzir o trabalho de consolidar planilhas",
      "Dar a cada perfil a visão de que precisa para tomar decisões",
    ],
    roadmap: [
      "Consolidar a base técnica, autenticação e permissões",
      "Implementar cadastros, registro de vendas e importação de CSV",
      "Construir painéis, metas e relatórios essenciais",
    ],
    technologies: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js"],
    technologyGroups: [
      { label: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { label: "Backend", items: ["Java 21", "Spring Boot", "Spring Security"] },
      { label: "Dados e ambiente", items: ["PostgreSQL", "Flyway", "Docker Compose"] },
    ],
    technologyGroupsNote:
      "Stack da base técnica e da implementação planejada. Os recursos comerciais ainda estão em desenvolvimento.",
    status: "em desenvolvimento",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "Full stack",
  },
  {
    title: "Projeto Linux",
    slug: "projeto-linux",
    summary:
      "Distribuição GNU/Linux para estudantes e iniciantes em desenvolvimento de software, com o objetivo de reduzir o trabalho de preparação do ambiente de programação.",
    description:
      "A proposta parte de uma dificuldade comum: preparar um computador para programar exige instalar e configurar um grande número de ferramentas e dependências antes da primeira atividade. O projeto prevê um sistema que entregue um ambiente de estudo utilizável desde o início, sem exigir que o iniciante conheça cada etapa antes de começar. A manutenção desse ambiente ao longo do curso também faz parte do conceito.",
    problem:
      "Quem está começando a programar perde tempo — e muitas vezes desiste — configurando o computador antes de escrever a primeira linha de código. Cada ferramenta nova traz uma instalação, uma configuração e uma chance de erro que não têm relação com o que se quer aprender. Essa barreira inicial separa quem tem apoio de quem não tem, e ela aparece já na primeira semana.",
    solution:
      "O projeto pretende simplificar a preparação e a manutenção do ambiente de desenvolvimento, entregando um sistema orientado ao estudo de programação desde o primeiro uso. Em vez de montar o ambiente ferramenta por ferramenta, o usuário começaria com o essencial resolvido e manteria o ambiente com poucas intervenções. O foco está na experiência do primeiro dia, não na quantidade de aplicativos incluídos.",
    audience:
      "Para estudantes de cursos técnicos e superiores, pessoas em transição de carreira e autodidatas que querem começar a programar sem montar o ambiente manualmente.",
    features: [
      "Ambiente de desenvolvimento pronto para o primeiro contato com programação",
      "Redução das etapas manuais de instalação das ferramentas",
      "Orientação inicial sobre o que usar e em que ordem",
      "Manutenção simplificada do ambiente ao longo do estudo",
      "Configurações iniciais adequadas às atividades comuns de curso",
      "Documentação de apoio para as dúvidas mais frequentes do iniciante",
    ],
    benefits: [
      "Menos tempo perdido com instalação e configuração",
      "Início do estudo mais próximo do conteúdo de programação",
      "Menor dependência de ajuda externa para montar o ambiente",
      "Ambiente previsível entre estudantes do mesmo grupo",
      "Atualizações que não interrompem o trabalho em andamento",
    ],
    roadmap: [
      "Listar o que um iniciante realmente precisa nos primeiros meses de estudo",
      "Delimitar o escopo mínimo do ambiente inicial",
      "Planejar como as atualizações serão aplicadas sem travar o estudo",
      "Organizar a documentação de introdução ao ambiente",
      "Validar a proposta com um grupo de estudantes",
    ],
    technologies: [],
    status: "planejado",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "Sistemas",
  },
  {
    title: "Forja Fluxo",
    slug: "flowforge",
    summary:
      "Plataforma de automação que permite desenhar fluxos de trabalho em um editor visual e conectar etapas de um processo entre sistemas.",
    description:
      "Forja Fluxo foi criado para transformar tarefas repetitivas em fluxos que uma equipe consegue visualizar, revisar e reutilizar. No editor, cada nó representa uma etapa; as conexões mostram a ordem e as dependências. Por exemplo, um fluxo pode receber uma solicitação, validar os dados e encaminhá-la ao sistema responsável.\n\nO editor visual e a validação da estrutura dos fluxos já foram trabalhados e testados. O projeto segue em desenvolvimento para ampliar a execução de automações, as integrações e o acompanhamento de falhas.",
    problem:
      "Quando tarefas passam manualmente por várias ferramentas, é difícil entender o processo completo e descobrir em que etapa aconteceu uma falha.",
    solution:
      "Representar o processo como um grafo de etapas conectadas, validar sua estrutura e preparar a execução e o acompanhamento em um só lugar.",
    audience:
      "Equipes de desenvolvimento e operações que precisam integrar sistemas e reduzir tarefas manuais.",
    features: [
      "Editor visual de fluxos com nós e conexões",
      "Validação da estrutura do fluxo",
      "Em evolução: execução de automações, integrações e histórico por etapa",
    ],
    benefits: [
      "Documentar processos na própria interface",
      "Reduzir tarefas manuais na passagem de dados entre ferramentas",
      "Facilitar a identificação de falhas em fluxos encadeados",
    ],
    technologies: ["Java", "Spring Boot", "Next.js", "React Flow"],
    technologyGroups: [
      { label: "Frontend", items: ["Next.js", "React Flow"] },
      { label: "Backend e dados", items: ["Java", "Spring Boot", "PostgreSQL"] },
    ],
    status: "em desenvolvimento",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "Automação",
  },
  {
    title: "educAI",
    slug: "educai",
    summary:
      "Plataforma de aprendizagem de programação que usa IA para organizar trilhas de estudo em mapas interativos, do básico ao avançado.",
    description:
      "No educAI, a pessoa escolhe um tema de programação e recebe uma trilha organizada em tópicos, com explicações e atividades para praticar. A proposta é ajudar estudantes a decidir por onde começar e o que revisar antes de avançar.\n\nA aplicação usa IA para apoiar a geração das trilhas e a mentoria em conversa. A validação de exercícios e o registro de tentativas e progresso fazem parte da evolução do projeto, que ainda está em desenvolvimento.",
    problem:
      "Quem aprende programação por conta própria encontra muito conteúdo, mas nem sempre sabe em que ordem estudar ou o que praticar depois de cada tópico.",
    solution:
      "Organizar o estudo em um mapa interativo e aproximar teoria, prática e orientação em uma mesma experiência.",
    audience:
      "Estudantes de programação e desenvolvedores que querem aprender uma nova linguagem ou área de forma estruturada.",
    features: [
      "Trilhas de estudo personalizadas por tema",
      "Mapas interativos para navegar pelos tópicos",
      "Mentoria em conversa com IA",
      "Em evolução: validação de exercícios, histórico de tentativas e acompanhamento do progresso",
    ],
    benefits: [
      "Ter uma sequência clara de estudo em vez de uma lista solta de materiais",
      "Transformar cada tópico em uma oportunidade de prática",
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "Gemini"],
    technologyGroups: [
      { label: "Interface", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Flow"] },
      { label: "Autenticação e dados", items: ["Supabase Auth", "PostgreSQL"] },
      { label: "Inteligência artificial", items: ["Vercel AI SDK", "Gemini", "Groq"] },
    ],
    status: "em desenvolvimento",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "Full stack",
  },
  {
    title: "DevGuard AI",
    slug: "devguard-ai",
    summary:
      "Ferramenta de revisão inteligente de código e Pull Requests, que organiza o contexto das mudanças e aponta pontos de atenção para quem revisa.",
    description:
      "Posicionar uma camada de análise ao lado do desenvolvedor durante a revisão de um Pull Request é o núcleo da ideia: ela leria as mudanças propostas e devolveria observações organizadas. O objetivo não é substituir o julgamento de quem revisa, e sim encurtar o tempo entre abrir um PR e entender o que ele altera. O fluxo previsto é simples, do envio da mudança ao retorno das observações.",
    problem:
      "Revisar Pull Requests consome tempo desproporcional quando o conjunto de mudanças é grande ou quando o contexto de negócio não está claro. Pontos de atenção passam despercebidos por pressa, e os comentários de revisão repetem as mesmas observações a cada PR. Quem revisa acaba lendo alteração por alteração sem saber o que aquele conjunto pretendia resolver.",
    solution:
      "Para isso, a ferramenta analisaria as alterações propostas e devolveria um resumo do que mudou, possíveis problemas e perguntas para o autor. O desenvolvedor começaria a revisão com o contexto já montado, em vez de reconstruí-lo do zero. A decisão final continua com quem revisa; a ferramenta apenas organiza o ponto de partida.",
    audience:
      "Para desenvolvedores que revisam Pull Requests com frequência e para times que querem tornar a leitura de mudanças grandes mais rápida e mais consistente.",
    features: [
      "Resumo do que foi alterado em cada Pull Request",
      "Destaque de possíveis problemas e pontos de atenção",
      "Perguntas sugeridas para o autor da mudança",
      "Organização das observações por parte do código alterado",
      "Leitura de Pull Requests grandes dividida em blocos compreensíveis",
      "Registro das observações já levantadas em revisões anteriores",
    ],
    benefits: [
      "Menos tempo até entender o que um Pull Request mudou",
      "Revisões mais consistentes entre os membros do time",
      "Menos pontos de atenção deixando de ser vistos por pressa",
      "Menor repetição de comentários já feitos em revisões anteriores",
      "Entrada mais rápida para quem precisa revisar código fora da própria área",
    ],
    roadmap: [
      "Esboçar o fluxo de entrada, da abertura do PR à entrega das observações",
      "Priorizar os tipos de problema que a análise deve tentar reconhecer",
      "Definir o formato do resumo entregue ao revisor",
      "Validar a proposta em revisões reais do próprio trabalho",
    ],
    technologies: [],
    status: "planejado",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "IA",
  },

  {
    title: "CloudVault",
    slug: "cloudvault",
    summary:
      "Armazenamento seguro de arquivos em nuvem com controle de acesso, permissões por pessoa e histórico de versões.",
    description:
      "O produto é desenhado em torno de três perguntas: quem pode ver, quem pode alterar e o que mudou. Para respondê-las, cada arquivo teria dono, regras de acesso e um histórico de versões consultável. Tratar a permissão como parte do arquivo, e não como configuração separada feita depois, é a premissa.",
    problem:
      "Arquivos importantes circulam por links genéricos e pastas compartilhadas sem controle real de quem tem acesso. Quando alguém altera um documento, a versão anterior desaparece e a dúvida sobre qual arquivo está correto vira discussão. O problema não é guardar os arquivos: é governar o acesso a eles e manter o histórico.",
    solution:
      "O conceito parte de um espaço de arquivos em nuvem com permissões por pessoa e por pasta, combinadas de forma previsível, e versionamento de cada alteração. Qualquer pessoa envolvida poderia consultar quem alterou o quê e recuperar uma versão anterior quando necessário. O foco está na governança do conteúdo, não apenas no espaço de armazenamento.",
    audience:
      "Para equipes que compartilham documentos com pessoas em níveis de acesso diferentes e para profissionais que precisam manter controle sobre versões de arquivos importantes.",
    features: [
      "Armazenamento de arquivos organizados em pastas com dono",
      "Permissões de visualização e de edição por pessoa",
      "Histórico de versões com data e autor de cada alteração",
      "Recuperação de uma versão anterior de um arquivo",
      "Registro de quem acessou e quem alterou cada arquivo",
      "Compartilhamento com nível de acesso definido no momento do envio",
    ],
    benefits: [
      "Controle claro sobre quem vê e quem altera cada arquivo",
      "Versões anteriores preservadas em vez de sobrescritas",
      "Menos discussão sobre qual documento está correto",
      "Rastreabilidade de acessos e alterações",
      "Compartilhamento externo com limite de permissão definido",
    ],
    roadmap: [
      "Modelar as permissões e como elas se combinam",
      "Estruturar o versionamento e a recuperação de arquivos anteriores",
      "Consolidar o registro de acessos e alterações",
      "Organizar a estrutura de pastas e as regras de compartilhamento",
    ],
    technologies: [],
    status: "planejado",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "Back-end",
  },
  {
    title: "QueueFlow",
    slug: "queueflow",
    summary:
      "Sistema de gerenciamento de filas em tempo real, criado para organizar o atendimento e reduzir a incerteza sobre o tempo de espera.",
    description:
      "Ver a fila como um fluxo contínuo é a premissa: cada item teria posição, status e histórico visíveis tanto para quem atende quanto para quem espera. No lugar da organização improvisada — senha solta, planilha e ordem combinada por palavra —, o produto propõe um andamento previsível e observável. O acompanhamento em tempo real é o centro do produto.",
    problem:
      "Filas mal acompanhadas geram dúvida constante: quem é o próximo, quanto tempo falta e quem já foi atendido. Em ambiente com movimento alto, essa incerteza vira reclamação e sobrecarrega quem está no balção respondendo uma pergunta que o sistema deveria responder. A organização operacional também sofre, porque ninguém enxerga o volume real de espera.",
    solution:
      "Pensado para o balção, o sistema manteria a fila atualizada a cada entrada e a cada atendimento, exibindo posição, andamento e histórico. Quem organiza o atendimento teria visão do volume e do ritmo, em vez de estimar pelo olhar. A experiência pretendida é direta: entrar na fila, acompanhar o próprio lugar e ser chamado na ordem.",
    audience:
      "Para atendimentos presenciais com movimento constante — clínicas, balcões, secretarias e eventos — e para equipes que precisam acompanhar o volume da fila sem controle manual.",
    features: [
      "Entrada na fila com registro do horário de chegada",
      "Posição atual de cada pessoa na fila",
      "Acompanhamento do andamento do atendimento em tempo real",
      "Chamada da próxima pessoa na ordem definida",
      "Histórico de atendimentos do período",
      "Indicadores de volume e de ritmo de espera",
    ],
    benefits: [
      "Redução da incerteza sobre o tempo de espera",
      "Ordem de atendimento transparente para quem chega e para quem atende",
      "Visão de volume para quem organiza o balção",
      "Menos perguntas repetidas ao responsável pelo atendimento",
      "Registro do atendimento para conferência posterior",
    ],
    roadmap: [
      "Desenhar o modelo de entrada, de prioridade e de saída da fila",
      "Estruturar o acompanhamento em tempo real do andamento",
      "Esquematizar a visão operacional de volume e de ritmo",
      "Detalhar o histórico de atendimentos e os indicadores do período",
    ],
    technologies: [],
    status: "planejado",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "Back-end",
  },
  {
    title: "DataPulse AI",
    slug: "datapulse-ai",
    summary:
      "Plataforma de análise de dados em linguagem natural: a pergunta sai em texto corrido e a resposta volta em linguagem de negócio.",
    description:
      "Trocar a interface de consulta por uma conversa é a aposta do produto: o usuário escreve a pergunta como falaria com um analista e recebe uma resposta acompanhada dos números que a sustentam. A plataforma deveria compreender a intenção por trás da pergunta e devolver leitura, não apenas uma tabela. O objetivo é aproximar quem decide dos dados que já existem no contexto dele.",
    problem:
      "Em muitas áreas os dados existem, mas ficam inacessíveis para quem precisa deles: a consulta exige conhecimento técnico e o caminho até a resposta depende de uma pessoa específica. Perguntas simples — qual mês teve o melhor resultado, onde o volume caiu — viram solicitação formal e fila de espera. A informação chega tarde e, muitas vezes, já desatualizada.",
    solution:
      "Para dar resposta a isso, a solução seria uma camada de análise por linguagem natural sobre os dados do próprio contexto do usuário. A pergunta seria interpretada, a análise montada e a resposta apresentada em termos de negócio, com o detalhe disponível para quem quiser conferir. A interação pretendida se parece mais com conversar com um analista do que com operar uma ferramenta de consulta.",
    audience:
      "Para gestores e profissionais que precisam responder perguntas sobre seus dados no dia a dia e que não têm acesso — nem tempo — para aprender consultas técnicas.",
    features: [
      "Campo de pergunta em linguagem natural sobre os dados disponíveis",
      "Resposta em texto com os números que sustentam a conclusão",
      "Aprofundamento da análise por perguntas de acompanhamento",
      "Apresentação de gráficos quando a comparação ajudar a leitura",
      "Indicação da origem dos dados usados em cada resposta",
      "Sugestão de perguntas frequentes para quem está começando",
    ],
    benefits: [
      "Acesso a análises sem depender de conhecimento de consulta técnica",
      "Resposta em minutos, em vez de passar por fila de solicitação",
      "Maior autonomia de quem toma decisão no dia a dia",
      "Linguagem de negócio no lugar de estruturas de dados",
      "Transparência sobre a origem de cada número apresentado",
    ],
    roadmap: [
      "Determinar o formato das perguntas e o tipo de resposta esperada",
      "Escolher o conjunto inicial de dados sobre o qual a análise incidirá",
      "Estruturar como a resposta apresenta números e comparações",
      "Catalogar as perguntas feitas para ampliar a cobertura",
    ],
    technologies: [],
    status: "planejado",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "IA",
  },
  {
    title: "CivicFlow",
    slug: "civicflow",
    summary:
      "Solução colaborativa de acessibilidade urbana, onde as pessoas registram e organizam informações sobre barreiras e condições de circulação na cidade.",
    description:
      "O desenho prevê um espaço onde qualquer pessoa contribua com informações sobre acessibilidade — calçadas, travessias, barreiras, acessos — e onde essas contribuições sejam organizadas em um acervo comum. Dar visibilidade a problemas que quem vive a rotina já conhece, mas que raramente aparecem reunidos, é o propósito. O produto se apoia na colaboração: quanto mais gente registra, mais útil fica para os próximos.",
    problem:
      "Quem se desloca com mobilidade reduzida planeja trajetos com informação incompleta e desatualizada, quase sempre repassada de pessoa para pessoa. Quando uma calçada está interditada ou um acesso mudou, isso se espalha devagar e cada pessoa descobre o problema no caminho. Não falta vontade de ajudar: falta um lugar comum onde a informação seja registrada e encontrada.",
    solution:
      "O que se propõe é uma solução colaborativa de acessibilidade urbana: quem enxerga uma barreira registra, quem precisa da informação consulta, e as contribuições ficam organizadas por local e por tipo de questão. Cuidar da organização do conteúdo e da confiabilidade do que é publicado faz parte do produto. O valor está na soma das contribuições individuais em uma fonte única de referência.",
    audience:
      "Para quem se desloca com mobilidade reduzida, para cuidadores e familiares que planejam trajetos e para moradores que querem registrar o que encontram na própria rua.",
    features: [
      "Registro colaborativo de barreiras e condições de acessibilidade",
      "Organização das contribuições por local e por tipo de questão",
      "Consulta das informações antes de um deslocamento",
      "Avaliação e atualização das contribuições pela comunidade",
      "Destaque de problemas que se repetem em uma mesma região",
      "Sinalização de informações desatualizadas para revisão",
    ],
    benefits: [
      "Mais visibilidade para problemas de acessibilidade do dia a dia",
      "Informação reunida em um lugar só, em vez de dispersa",
      "Contribuição simples, feita por quem está no local",
      "Base comum para decidir trajetos e rotas do cotidiano",
      "Atualização contínua pela própria comunidade",
    ],
    roadmap: [
      "Especificar como uma contribuição é registrada e validada",
      "Organizar o conteúdo por local e por categoria",
      "Planejar a consulta das informações por quem se desloca",
      "Definir critérios para sinalizar conteúdo desatualizado",
    ],
    technologies: [],
    status: "planejado",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "Full stack",
  },
  {
    title: "EcoGrid",
    slug: "ecogrid",
    summary:
      "Acompanhamento de consumo e desperdício de energia e água, com indicadores, histórico e metas para tornar a economia mensurável.",
    description:
      "Reunir o registro de consumo de energia e água em um painel com histórico, indicadores e comparações que façam sentido para quem usa é a base do produto. Cada pessoa poderia enxergar padrões — dias de maior consumo, meses atípicos, tendência do período — antes de procurar a causa. Assim, o produto aponta onde vale a pena agir, em vez de apenas listar números.",
    problem:
      "As contas de energia e água chegam consolidadas no fim do ciclo, quando o consumo já aconteceu. Sem histórico legível, não dá para saber se o mês ficou fora do padrão nem onde o desperdício ocorreu. O resultado é que hábitos que desperdiçam continuam iguais, porque ninguém os enxergou com clareza.",
    solution:
      "A aposta do projeto é converter o registro de consumo em indicadores acompanháveis ao longo do tempo: histórico, comparação entre períodos, identificação de picos e metas de redução. A pessoa veria onde o consumo sobe e poderia testar mudanças de hábito avaliando o resultado depois. O produto se apoia nas informações de consumo já disponíveis; seu papel é organizar e interpretar esses dados.",
    audience:
      "Para pessoas e famílias que querem reduzir a conta sem adivinhar onde economizar, e para pequenas organizações que precisam acompanhar o consumo dos próprios espaços.",
    features: [
      "Registro do consumo de energia e água ao longo do tempo",
      "Histórico mensal com comparação entre períodos",
      "Indicadores de consumo e de variação",
      "Identificação de picos e de meses fora do padrão",
      "Metas de redução com acompanhamento do progresso",
      "Resumo visual do desperdício identificado",
    ],
    benefits: [
      "Consumo compreensível, não apenas um número na conta",
      "Identificação de onde o desperdício acontece",
      "Comparação objetiva entre meses e períodos",
      "Metas que dão direção para a redução",
      "Decisão de economia apoiada em histórico, e não em sensação",
    ],
    roadmap: [
      "Modelar como o consumo é registrado e organizado por período",
      "Estruturar os indicadores e as comparações principais",
      "Planejar a identificação de picos e padrões fora do habitual",
      "Desenhar o modelo de metas e o acompanhamento da redução",
    ],
    technologies: [],
    status: "planejado",
    images: ["/projects/placeholder.png"],
    featured: false,
    category: "Full stack",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(limit?: number): Project[] {
  const featured = projects.filter((project) => project.featured);
  return limit ? featured.slice(0, limit) : featured;
}

export function getProjectCategories(): string[] {
  return Array.from(new Set(projects.map((project) => project.category))).sort();
}

export const posts = [
    {
        id: 'linux-operating-systems-architecture',
        title: 'Raio-X de Sistemas Operacionais para Servidores: Arquitetura e Decisões de Projeto em RHEL, CentOS e Slackware',
        date: '2026-12-06',
        excerpt: 'Pesquisa bibliográfica sobre arquitetura do núcleo, processos, sincronização, memória, E/S, sistemas de arquivos e segurança em RHEL, CentOS e Slackware. Artigo em formato IEEE, com 37 referências.',
        tags: [
            'Linux',
            'Sistemas Operacionais',
            'RHEL',
            'CentOS',
            'Slackware'
        ],
        type: 'pdf',
        pdfUrl: 'pdfs/linux-operating-systems-architecture.pdf',
        metadata: {
            author: 'Vitor Hugo Altmann',
            university: 'Universidade Comunitária da Região de Chapecó (Unochapecó)',
            location: 'Chapecó, Santa Catarina, Brasil',
            abstract: 'Este artigo amplia uma análise anterior de escalonadores e examina sete componentes de RHEL 9.0, CentOS Linux 7 e Slackware 15.0. A pesquisa bibliográfica distingue mecanismos comuns do kernel de escolhas de configuração e manutenção, discutindo os ganhos e as limitações de cada decisão de projeto. O CentOS Linux 7 é tratado como referência histórica, com suporte encerrado; não foram realizados benchmarks.'
        }
    },
    {
        id: 'analise-desempenho-threads',
        title: 'Análise de Desempenho: Processamento Concorrente de IDs utilizando POSIX e Win32 Threads',
        date: '2026-10-29',
        excerpt: 'Análise de processamento sequencial e concorrente em C, com threads nativas, mutexes e diferentes escalas de carga. Inclui nota técnica de reprodutibilidade.',
        tags: [
            'C',
            'POSIX',
            'Win32',
            'Threads',
            'Concorrência'
        ],
        type: 'pdf',
        pdfUrl: 'pdfs/analise_desempenho_threads.pdf',
        supplementUrl: 'pdfs/notas/nota_tecnica_threads.pdf',
        metadata: {
            author: 'Vitor Hugo Altmann',
            university: 'Unochapecó — Ciência da Computação',
            location: 'Chapecó, SC, Brasil',
            abstract: 'Desenvolvimento e análise de desempenho de um sistema orquestrador multiprocesso e multithread para consumir IDs, simular enriquecimento de dados e gravar resultados com sincronização. A nota técnica complementar detalha a geração de cargas e a reprodutibilidade dos experimentos.'
        }
    },
    {
        id: 'comparativa-escalonadores-linux',
        title: 'Análise Comparativa de Escalonadores de Processos em Sistemas Operacionais para Servidores Críticos: CentOS, RHEL e Slackware',
        date: '2026-08-19',
        excerpt: 'A eficiência de um servidor crítico em ambientes corporativos depende diretamente da capacidade do seu SO em gerenciar recursos de hardware. O coração deste gerenciamento é o escalonador de processos (scheduler)...',
        tags: [
            'Linux',
            'Escalonadores',
            'Sistemas Operacionais',
            'RHEL',
            'CentOS',
            'Slackware'
        ],
        type: 'pdf',
        pdfUrl: 'pdfs/comparativa-escalonadores-linux.pdf',
        metadata: {
            author: 'Vitor Hugo Altmann',
            university: 'Universidade Comunitária da Região de Chapecó (Unochapecó)',
            location: 'Chapecó, Santa Catarina, Brasil',
            abstract: 'A eficiência de um servidor crítico em ambientes corporativos depende diretamente da capacidade do seu Sistema Operacional em gerenciar os recursos de hardware. O coração deste gerenciamento é o escalonador de processos (scheduler), responsável por distribuir o tempo de CPU entre as tarefas de forma justa e otimizada. Este artigo apresenta uma análise profunda dos mecanismos de escalonamento presentes em três distribuições Linux consolidadas em servidores point release: Red Hat Enterprise Linux (RHEL), CentOS e Slackware. Discutimos o funcionamento de baixo nível do Completely Fair Scheduler (CFS), sua interação com arquiteturas de hardware modernas, os requisitos mínimos e os cenários ideais de uso para cada sistema.'
        },
        content: ''
    }
];

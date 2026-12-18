/* Demo: Contabilidade — empresa fictícia "Vértice Contabilidade" */
window.DEMO = {
    slug: 'contabilidade',
    niche: 'Contabilidade',
    brand: {
        name: 'Vértice Contabilidade', initials: 'VC', tagline: 'Contabilidade digital para pequenas empresas',
        accent: '#1d4ed8', city: 'Belo Horizonte – MG', address: 'Av. Exemplo, 1000 – sala 804', hours: 'Seg a sex, 8h às 18h · Assistente 24h'
    },
    hero: {
        icon: 'calc', eyebrow: 'Atendemos MEI, Simples e Lucro Presumido em {cidade}',
        title: 'Descubra em 1 minuto quanto sua empresa pode economizar de imposto.',
        subtitle: 'Simulador de regime tributário, abertura de empresa sem burocracia e um portal onde você acompanha guias e documentos, tudo pelo celular.',
        cta: 'Simular meu imposto', ctaTarget: '#ferramenta', secondaryTarget: '#agendar', secondary: 'Agendar conversa'
    },
    stats: [['+380', 'empresas atendidas'], ['R$ 2,1 mi', 'economizados em impostos'], ['< 5 min', 'para a primeira resposta']],
    heroCard: {
        title: 'Portal do cliente', subtitle: 'O que seu cliente vê ao entrar',
        rows: [['file', 'DAS de dezembro disponível', 'vence 20/12'], ['check', 'Folha de pagamento enviada', 'hoje'], ['bell', 'Certidão negativa renovada', 'ontem'], ['chart', 'Faturamento do mês: R$ 48.200', 'atualizado']]
    },
    servicesTitle: 'Contabilidade completa, sem papelada',
    servicesSubtitle: 'Você cuida do negócio; a gente cuida dos prazos, guias e obrigações.',
    services: [
        { icon: 'spark', title: 'Abertura de empresa', desc: 'CNPJ, alvará e inscrições em até 10 dias úteis, com acompanhamento online de cada etapa.', price: 'A partir de R$ 590' },
        { icon: 'calc', title: 'Planejamento tributário', desc: 'Comparamos Simples, Presumido e Real todo ano para você pagar o mínimo legal.', price: 'Incluso nos planos' },
        { icon: 'user', title: 'Departamento pessoal', desc: 'Folha, pró-labore, férias, eSocial e FGTS Digital sem erro e sem multa.', price: 'R$ 45 por funcionário' },
        { icon: 'file', title: 'Fiscal e obrigações', desc: 'Emissão de guias, SPED, DCTFWeb e certidões, com aviso automático antes de cada vencimento.', price: 'Planos a partir de R$ 289/mês' },
        { icon: 'chart', title: 'Relatórios gerenciais', desc: 'DRE e fluxo de caixa mensais explicados em linguagem simples.', price: 'Plano Gestão' },
        { icon: 'shield', title: 'Regularização', desc: 'Saímos com você da malha fina, de dívidas ativas e de CNPJ irregular.', price: 'Sob consulta' }
    ],
    tool: {
        nav: 'Simulador', icon: 'calc', eventType: 'orcamento', eventLabel: 'Simulação',
        title: 'Simulador de regime tributário',
        subtitle: 'Uma estimativa rápida de quanto você pagaria de imposto em cada regime. Na reunião, fazemos a conta exata.',
        fields: [
            { id: 'atividade', label: 'Atividade principal', type: 'chips', required: true, value: 'servicos', options: [['comercio', 'Comércio'], ['servicos', 'Serviços'], ['industria', 'Indústria'], ['profissional', 'Profissional liberal']] },
            { id: 'faturamento', label: 'Faturamento mensal médio', type: 'range', min: 5000, max: 400000, step: 5000, value: 60000, money: true },
            { id: 'folha', label: 'Folha de pagamento mensal (com pró-labore)', type: 'range', min: 0, max: 150000, step: 2500, value: 15000, money: true },
            { id: 'regime', label: 'Regime atual', type: 'select', value: 'simples', options: [['mei', 'MEI'], ['simples', 'Simples Nacional'], ['presumido', 'Lucro Presumido'], ['naosei', 'Não sei']] }
        ],
        button: 'Calcular economia',
        leadButton: 'Receber a análise completa',
        reply: 'Olá, {nome}! Recebemos sua simulação ({resultado}). Um contador da Vértice vai revisar os números e te chama hoje para mostrar a economia detalhada. Sem compromisso.',
        compute: function (v) {
            var f = v.faturamento, folha = v.folha, anual = f * 12;
            var fatorR = folha / f;
            // Alíquotas efetivas aproximadas para demonstração (não substituem cálculo contábil)
            var simplesAliq;
            if (v.atividade === 'comercio') { simplesAliq = anual <= 180000 ? 0.04 : anual <= 360000 ? 0.073 : anual <= 720000 ? 0.085 : anual <= 1800000 ? 0.10 : 0.12; }
            else if (v.atividade === 'industria') { simplesAliq = anual <= 180000 ? 0.045 : anual <= 360000 ? 0.078 : anual <= 720000 ? 0.09 : anual <= 1800000 ? 0.105 : 0.125; }
            else if (fatorR >= 0.28) { simplesAliq = anual <= 180000 ? 0.06 : anual <= 360000 ? 0.087 : anual <= 720000 ? 0.10 : anual <= 1800000 ? 0.115 : 0.135; }
            else { simplesAliq = anual <= 180000 ? 0.155 : anual <= 360000 ? 0.17 : anual <= 720000 ? 0.185 : anual <= 1800000 ? 0.195 : 0.21; }
            var presAliq = v.atividade === 'comercio' || v.atividade === 'industria' ? 0.115 : 0.1633;
            var simples = f * simplesAliq, presumido = f * presAliq + folha * 0.2;
            var podeSimples = anual <= 4800000;
            var melhor = podeSimples && simples <= presumido ? 'Simples Nacional' : 'Lucro Presumido';
            var atualCusto = v.regime === 'presumido' ? presumido : v.regime === 'simples' ? simples : Math.max(simples, presumido);
            var melhorCusto = Math.min(podeSimples ? simples : Infinity, presumido);
            var eco = Math.max(0, atualCusto - melhorCusto);
            var brl = function (n) { return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };
            var lines = [
                ['Simples Nacional (≈ ' + (simplesAliq * 100).toFixed(1).replace('.', ',') + '%)', podeSimples ? brl(simples) + '/mês' : 'acima do limite'],
                ['Lucro Presumido (≈ impostos + INSS patronal)', brl(presumido) + '/mês'],
                ['Fator R (folha ÷ faturamento)', (fatorR * 100).toFixed(0) + '%']
            ];
            if (eco > 0) { lines.push(['Economia estimada no ano', brl(eco * 12)]); }
            return {
                kicker: 'Regime indicado', title: melhor + (eco > 0 ? ' · economia de ' + brl(eco) + '/mês' : ''),
                lines: lines,
                note: (v.atividade === 'servicos' || v.atividade === 'profissional') && fatorR < 0.28 && fatorR > 0.15 ? 'Dica: com um ajuste no pró-labore seu Fator R passa de 28% e você cai no Anexo III, com imposto bem menor.' : 'Estimativa simplificada para demonstração. A análise completa considera ISS/ICMS do seu município, créditos e atividades secundárias.',
                eventTitle: 'Simulação: ' + melhor + ' · fat. ' + brl(f) + '/mês',
                value: Math.round(eco * 12)
            };
        }
    },
    booking: {
        nav: 'Agendar', title: 'Converse com um contador', subtitle: 'Escolha o assunto e o horário. A reunião pode ser por vídeo ou no escritório.',
        serviceLabel: 'Assunto', priceLabel: 'Investimento',
        services: [['Abrir minha empresa', '30 min', 'Gratuito', 590], ['Trocar de contador', '30 min', 'Gratuito', 3500], ['Reduzir impostos', '45 min', 'Gratuito', 4200], ['Sair do MEI', '30 min', 'Gratuito', 2800], ['Regularizar pendências', '45 min', 'Gratuito', 1500]],
        slots: ['08:30', '09:30', '10:30', '11:30', '14:00', '15:00', '16:00', '17:00'],
        confirmLabel: 'Agendar reunião',
        reply: 'Olá, {nome}! Sua reunião sobre "{servico}" está marcada para {quando}. Enviaremos o link da chamada 1h antes.\n\nPara agilizar, responda com seu CNPJ (se já tiver) e o regime atual.\n\nResponda 1 para confirmar ou 2 para remarcar.'
    },
    testimonialsTitle: 'Empresários que pararam de se preocupar com imposto',
    testimonials: [
        ['O simulador mostrou que eu pagava Presumido à toa. Mudamos para o Simples e economizei quase R$ 3 mil por mês.', 'Ricardo M.', 'Agência de marketing'],
        ['Abri meu CNPJ pelo celular, acompanhando cada etapa. Nunca precisei ir ao escritório.', 'Juliana P.', 'Psicóloga'],
        ['O aviso de vencimento no WhatsApp acabou com as multas. Simples assim.', 'Fernando A.', 'Loja de autopeças']
    ],
    faq: [
        ['Quanto custa a mensalidade?', 'Planos a partir de R$ 289/mês para empresas de serviço no Simples, sem funcionários. O valor final depende de regime, faturamento e número de funcionários.'],
        ['Como funciona a troca de contador?', 'Nós cuidamos de tudo: pedimos os arquivos ao contador anterior, conferimos pendências e assumimos sem interrupção. Leva em média 15 dias.'],
        ['Atendem empresas de outras cidades?', 'Sim. Todo o atendimento é digital, com reuniões por vídeo e documentos pelo portal.'],
        ['O simulador é exato?', 'É uma estimativa para orientar. A análise completa, gratuita, considera o ISS/ICMS do seu município e as atividades exatas do seu CNPJ.']
    ],
    chat: {
        agent: 'Ana · Assistente Vértice', nudge: 'Oi! Quer saber se está pagando imposto demais?',
        greeting: 'Olá! Sou a Ana, assistente virtual da {empresa}. Respondo na hora sobre abertura de empresa, impostos e mensalidades. Como posso ajudar?',
        quick: [
            ['Quero abrir uma empresa', 'Ótimo! Abrimos seu CNPJ em até 10 dias úteis, a partir de R$ 590, e você acompanha cada etapa pelo celular. Quer agendar uma conversa gratuita de 30 min para definirmos o melhor enquadramento?', 'booking'],
            ['Pago imposto demais?', 'Dá para descobrir agora: o simulador compara Simples e Presumido com o seu faturamento e a sua folha. Leva 1 minuto.', 'tool'],
            ['Quanto custa?', 'Planos a partir de R$ 289/mês (serviços, Simples, sem funcionários). Com funcionários, R$ 45 por pessoa. Quer que um contador monte uma proposta para você?', 'lead'],
            ['Quero trocar de contador', 'A troca é tranquila: pedimos tudo ao contador anterior e assumimos sem interrupção, em média em 15 dias. Vamos marcar uma conversa?', 'booking']
        ],
        keywords: [
            [['mei', 'microempreendedor'], 'Se você fatura mais de R$ 81 mil por ano ou quer contratar mais de 1 funcionário, é hora de sair do MEI. Fazemos a migração para ME sem você perder prazos. Quer agendar?', 'booking'],
            [['imposto', 'simples', 'presumido', 'economizar', 'tributo'], 'O simulador compara os regimes com os seus números em 1 minuto. Quer abrir?', 'tool'],
            [['preco', 'valor', 'mensalidade', 'custa', 'honorario'], 'Planos a partir de R$ 289/mês. O valor final depende do regime e do número de funcionários. Posso pedir para um contador montar a proposta?', 'lead'],
            [['abrir', 'cnpj', 'empresa nova'], 'Abrimos seu CNPJ em até 10 dias úteis, a partir de R$ 590. Quer agendar uma conversa gratuita?', 'booking'],
            [['irpf', 'imposto de renda', 'declaracao'], 'Fazemos a declaração de IR de pessoa física a partir de R$ 180, e para clientes do plano empresarial é gratuita para os sócios.', null],
            [['horario', 'endereco', 'onde fica'], 'Atendemos de segunda a sexta, das 8h às 18h, no escritório ou por vídeo. Este assistente responde 24h.', null]
        ],
        handoff: 'Um contador vai te chamar no WhatsApp ainda hoje, em horário comercial.'
    },
    dashboard: {
        title: 'Painel do escritório', leadValue: 3500,
        kpis: [
            { id: 'leads', label: 'Novos contatos no mês', from: 'lead|orcamento' },
            { id: 'reunioes', label: 'Reuniões agendadas', from: 'agenda' },
            { id: 'auto', label: 'Dúvidas respondidas pelo assistente', from: 'chats' },
            { id: 'pipeline', label: 'Potencial em novos contratos (ano)', sum: ['agenda', 'lead', 'orcamento'], money: true }
        ],
        kpiBase: { leads: 46, reunioes: 19, auto: 312, pipeline: 84600 },
        seed: [
            ['agenda', 'Carlos Henrique', 'Reduzir impostos', 'amanhã, 10:30', 4200, 38],
            ['orcamento', 'Patrícia Lemos', 'Simulação: Simples Nacional · fat. R$ 42.000/mês', '(31) 9••••-2210', 5400, 95],
            ['lead', 'Studio Arq Design', 'Quer trocar de contador', '(31) 9••••-8841 · via assistente', 3500, 160],
            ['agenda', 'Marcos Vinícius', 'Abrir minha empresa', 'qui, 14:00', 590, 300],
            ['lead', 'Bruna Teixeira', 'Sair do MEI, faturando 9 mil/mês', '(31) 9••••-1045 · via assistente', 2800, 520]
        ],
        roi: { contacts: 80, conversion: 25, ticket: 3600, ticketLabel: 'Valor de um novo cliente no 1º ano (mensalidades + abertura)', ticketMin: 500, ticketMax: 20000, ticketStep: 100, minutesPerContact: 12 },
        features: [
            'Site profissional com a sua marca, rápido e otimizado para o Google',
            'Simulador de impostos que transforma visitante em contato qualificado',
            'Agendamento online de reuniões, com lembrete automático no WhatsApp',
            'Assistente com IA que responde dúvidas 24h e passa o contato para a equipe',
            'Portal do cliente com guias, documentos e avisos de vencimento',
            'Painel com contatos, reuniões e potencial de novos contratos'
        ]
    },
    faqNav: 'Dúvidas'
};

/* Roteiro do Consultor WiserTech para prestadores de serviço */
window.PROPOSTA = {
    publico: 'prestadores de serviço', seu: 'sua empresa', umNegocio: 'uma empresa de serviços',
    askEmpresa: 'Qual o nome da sua empresa?', placeholderEmpresa: 'Nome da empresa',
    unidadeVolume: 'pedidos de orçamento', unidadeGanho: 'serviços fechados', labelTicket: 'valor médio de serviço',
    defaults: { volume: 40, ticket: 400, lost: 0.3, conversion: 0.35, minutes: 10 },
    steps: [
        {
            id: 'ramo', type: 'single', perfil: 'Ramo', ask: 'Qual o tipo de serviço que vocês prestam?',
            options: [
                { v: 'reparo', l: 'Manutenção e reparos gerais' }, { v: 'tecnico', l: 'Elétrica, hidráulica ou ar-condicionado' },
                { v: 'limpeza', l: 'Limpeza, jardinagem ou dedetização' }, { v: 'reforma', l: 'Reformas e obras' },
                { v: 'assist', l: 'Instalação e assistência técnica' }, { v: 'outro', l: 'Outro' }
            ]
        },
        {
            id: 'equipe', type: 'single', perfil: 'Equipe', ask: 'Quantas pessoas trabalham em campo?',
            options: [{ v: 'solo', l: 'Trabalho sozinho' }, { v: 'peq', l: 'De 2 a 5' }, { v: 'med', l: 'De 6 a 15' }, { v: 'gde', l: 'Mais de 15' }],
            reply: function (v) { return v === 'solo' ? 'Quem está com a mão na massa não consegue responder o celular. É exatamente aí que a gente entra.' : 'Com equipe na rua, saber quem está onde e o que falta fazer já economiza muitas ligações.'; }
        },
        {
            id: 'dores', type: 'multi', ask: 'O que mais atrapalha o seu dia?',
            options: [
                { v: 'orcamento', l: 'Vou fazer orçamento que não fecha', pain: 'Deslocamento e tempo gastos em orçamentos que não fecham.', mods: ['orcamento'] },
                { v: 'resposta', l: 'Não consigo responder enquanto estou trabalhando', pain: 'Cliente que manda mensagem durante um serviço fica sem resposta e chama outro.', mods: ['assistente'] },
                { v: 'agenda', l: 'Agenda da equipe é bagunçada', pain: 'Agenda em caderno ou grupo de WhatsApp: atrasos e visitas esquecidas.', mods: ['agenda', 'os'] },
                { v: 'cobranca', l: 'Atraso de pagamento e cobrança manual', pain: 'Cobrança manual e pagamentos atrasados afetando o caixa.', mods: ['cobranca'] },
                { v: 'recorrencia', l: 'Cliente não volta para manutenção', pain: 'Manutenções preventivas não são oferecidas: o cliente só volta quando quebra.', mods: ['recorrencia'] },
                { v: 'google', l: 'Poucas avaliações no Google', pain: 'Poucas avaliações no Google, mesmo com clientes satisfeitos.', mods: ['avaliacoes'] }
            ]
        },
        {
            id: 'volume', type: 'single', role: 'volume', perfil: 'Pedidos de orçamento por mês', ask: 'Quantos pedidos de orçamento chegam por mês?',
            options: [{ v: 'a', l: 'Até 20', n: 15 }, { v: 'b', l: 'De 20 a 60', n: 40 }, { v: 'c', l: 'De 60 a 150', n: 100 }, { v: 'd', l: 'Mais de 150', n: 180 }]
        },
        {
            id: 'perda', type: 'single', role: 'lost', perfil: 'Pedidos sem resposta rápida', ask: 'Quantos desses ficam sem resposta rápida porque você está ocupado?',
            options: [
                { v: 'a', l: 'Quase nenhum', n: 0.1 },
                { v: 'b', l: 'Alguns', n: 0.25 },
                { v: 'c', l: 'Muitos', n: 0.45, pain: 'Boa parte dos pedidos de orçamento fica sem resposta no mesmo dia.' },
                { v: 'd', l: 'Não sei', n: 0.3, mods: ['crm'] }
            ]
        },
        {
            id: 'ticket', type: 'single', role: 'ticket', perfil: 'Valor médio de serviço', ask: 'Qual o valor médio de um serviço?',
            options: [{ v: 'a', l: 'Até R$ 200', n: 150 }, { v: 'b', l: 'De R$ 200 a R$ 600', n: 400 }, { v: 'c', l: 'De R$ 600 a R$ 2.000', n: 1200 }, { v: 'd', l: 'Acima de R$ 2.000', n: 3500 }]
        }
    ],
    base: ['site', 'assistente'],
    fallback: ['orcamento', 'agenda', 'avaliacoes', 'crm'],
    modules: {
        site: { fase: 1, name: 'Site que gera pedidos', desc: 'Serviços, área de atendimento e avaliações, com botão de orçamento em todas as telas.', demo: '#servicos' },
        assistente: { fase: 1, name: 'Assistente 24h no WhatsApp', desc: 'Responde enquanto você trabalha: coleta fotos, endereço e urgência do problema.', demo: 'chat' },
        orcamento: { fase: 1, name: 'Orçamento instantâneo', desc: 'O cliente escolhe o serviço e recebe uma faixa de preço na hora; você só vai até lá quem já topou.', demo: '#ferramenta' },
        agenda: { fase: 1, name: 'Agenda de visitas', desc: 'Cliente escolhe o período; a equipe recebe a rota do dia e o cliente é avisado quando o técnico sai.', demo: '#agendar' },
        os: { fase: 2, name: 'Ordem de serviço digital', desc: 'Checklist, fotos de antes e depois e assinatura do cliente no celular do técnico.' },
        cobranca: { fase: 2, name: 'Cobrança por Pix com lembrete', desc: 'Link de pagamento enviado ao fim do serviço, com lembrete automático se atrasar.' },
        recorrencia: { fase: 2, name: 'Lembrete de manutenção preventiva', desc: 'Avisos automáticos (limpeza de ar, revisão, dedetização) que geram serviço recorrente.' },
        avaliacoes: { fase: 2, name: 'Avaliações no Google no automático', desc: 'Depois de cada serviço, o cliente recebe o link para avaliar; nota baixa vai primeiro para você.' },
        crm: { fase: 2, name: 'Painel da operação', desc: 'Orçamentos, visitas, serviços feitos e valores a receber numa tela.', demo: 'panel' }
    }
};

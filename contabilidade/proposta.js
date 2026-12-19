/* Roteiro do Consultor WiserTech para escritórios de contabilidade */
window.PROPOSTA = {
    publico: 'escritórios de contabilidade', seu: 'seu escritório', umNegocio: 'um escritório de contabilidade',
    askEmpresa: 'Qual o nome do seu escritório?', placeholderEmpresa: 'Nome do escritório',
    unidadeVolume: 'pedidos de orçamento', unidadeGanho: 'clientes novos', labelTicket: 'valor de um cliente no 1º ano',
    defaults: { volume: 20, ticket: 6600, lost: 0.3, conversion: 0.25, minutes: 12 },
    steps: [
        {
            id: 'carteira', type: 'single', perfil: 'Carteira de clientes', ask: 'Quantas empresas o escritório atende hoje?',
            options: [{ v: 'a', l: 'Até 50' }, { v: 'b', l: 'De 50 a 150' }, { v: 'c', l: 'De 150 a 400' }, { v: 'd', l: 'Mais de 400' }],
            reply: function (v) { return v === 'c' || v === 'd' ? 'Com essa carteira, cada minuto economizado por cliente vira dezenas de horas por mês. Vamos achar onde está esse tempo.' : 'Ótimo momento para estruturar: crescer com processo digital custa bem menos do que contratar.'; }
        },
        {
            id: 'canal', type: 'single', perfil: 'Atendimento hoje', ask: 'Como os clientes falam com o escritório na maior parte do tempo?',
            options: [
                { v: 'whats', l: 'WhatsApp no celular de alguém da equipe', pain: 'Atendimento preso no WhatsApp pessoal: sem histórico, sem fila e dependente de uma pessoa.', mods: ['assistente', 'crm'] },
                { v: 'tel', l: 'Telefone e e-mail', pain: 'Telefone e e-mail tomam a manhã da equipe com pedidos repetidos.', mods: ['assistente'] },
                { v: 'sistema', l: 'Já temos um sistema de atendimento' },
                { v: 'portal', l: 'Temos portal, mas o cliente não usa', pain: 'Portal existente com baixa adesão: o cliente volta para o WhatsApp.', mods: ['portal'] }
            ]
        },
        {
            id: 'dores', type: 'multi', ask: 'O que mais trava o dia a dia do escritório hoje?',
            options: [
                { v: 'docs', l: 'Cliente atrasa ou esquece de mandar documentos', pain: 'Fechamento atrasa porque documentos e notas chegam tarde ou incompletos.', mods: ['docs'] },
                { v: 'duvidas', l: 'Equipe responde as mesmas dúvidas o dia todo', pain: 'Horas da equipe técnica gastas com perguntas repetidas (DAS, prazos, certidões).', mods: ['assistente', 'ia'] },
                { v: 'guias', l: 'Enviar guias e lembrar vencimentos é manual', pain: 'Envio manual de guias e cobranças de vencimento, com risco de multa para o cliente.', mods: ['avisos', 'portal'] },
                { v: 'leads', l: 'Poucos clientes novos chegam pela internet', pain: 'Crescimento depende de indicação; o site não gera pedidos de orçamento.', mods: ['simulador', 'agenda'] },
                { v: 'onboarding', l: 'Entrada de cliente novo é lenta e cheia de papel', pain: 'Onboarding de cliente novo lento, com contrato e cadastro feitos à mão.', mods: ['onboarding'] },
                { v: 'visao', l: 'Não sei quantas propostas estão em aberto', pain: 'Sem visão do funil: propostas enviadas ficam sem acompanhamento.', mods: ['crm'] }
            ]
        },
        {
            id: 'volume', type: 'single', role: 'volume', perfil: 'Pedidos de orçamento por mês', ask: 'Quantas pessoas procuram o escritório pedindo orçamento por mês, mais ou menos?',
            options: [{ v: 'a', l: 'Até 10', n: 8 }, { v: 'b', l: 'De 10 a 30', n: 20 }, { v: 'c', l: 'De 30 a 60', n: 45 }, { v: 'd', l: 'Mais de 60', n: 80 }]
        },
        {
            id: 'perda', type: 'single', role: 'lost', perfil: 'Contatos sem resposta no mesmo dia', ask: 'E desses contatos, quantos ficam sem resposta no mesmo dia?',
            options: [
                { v: 'a', l: 'Quase nenhum', n: 0.12 },
                { v: 'b', l: 'Uns 20%', n: 0.2 },
                { v: 'c', l: 'Perto de 40% ou mais', n: 0.4, pain: 'Contatos novos esfriam sem resposta no mesmo dia e fecham com outro escritório.' },
                { v: 'd', l: 'Não tenho como medir', n: 0.3, pain: 'Não há medição de quantos contatos viram clientes.', mods: ['crm'] }
            ]
        },
        {
            id: 'ticket', type: 'single', role: 'ticket', perfil: 'Honorário mensal médio', ask: 'Qual o honorário mensal médio de um cliente?',
            options: [{ v: 'a', l: 'Até R$ 300', n: 3000 }, { v: 'b', l: 'De R$ 300 a R$ 800', n: 6600 }, { v: 'c', l: 'De R$ 800 a R$ 2.000', n: 16800 }, { v: 'd', l: 'Acima de R$ 2.000', n: 30000 }]
        },
        {
            id: 'sistema', type: 'single', perfil: 'Sistema contábil', ask: 'Qual sistema contábil vocês usam?',
            options: [
                { v: 'dominio', l: 'Domínio (Thomson Reuters)', mods: ['integracao'] }, { v: 'alterdata', l: 'Alterdata', mods: ['integracao'] },
                { v: 'questor', l: 'Questor', mods: ['integracao'] }, { v: 'outro', l: 'Outro', mods: ['integracao'] }, { v: 'nenhum', l: 'Nenhum / planilhas' }
            ],
            reply: function (v) { return v === 'nenhum' ? 'Sem problema: a solução funciona sozinha e organiza tudo num lugar.' : 'Boa. Dá para puxar guias e prazos direto do sistema, sem digitar de novo.'; }
        }
    ],
    base: ['site', 'assistente'],
    fallback: ['simulador', 'agenda', 'avisos', 'crm'],
    modules: {
        site: { fase: 1, name: 'Site que capta clientes', desc: 'Site com a marca do escritório, planos e prova social, pensado para virar pedido de orçamento.', demo: '#servicos' },
        assistente: { fase: 1, name: 'Assistente 24h no site e no WhatsApp', desc: 'Responde dúvidas frequentes, qualifica o contato e passa para a pessoa certa com o histórico.', demo: 'chat' },
        simulador: { fase: 1, name: 'Simulador de impostos', desc: 'Visitante compara Simples e Presumido em 1 minuto e deixa o contato para receber a análise.', demo: '#ferramenta' },
        agenda: { fase: 1, name: 'Agendamento de reuniões', desc: 'Lead escolhe assunto e horário; o contador recebe na agenda com o resumo da simulação.', demo: '#agendar' },
        docs: { fase: 1, name: 'Coleta automática de documentos', desc: 'Lembretes no WhatsApp até o cliente enviar notas e extratos, com checklist por empresa.' },
        avisos: { fase: 2, name: 'Guias e vencimentos no WhatsApp', desc: 'DAS, folha e impostos enviados automaticamente, com aviso antes do vencimento e confirmação de leitura.' },
        portal: { fase: 2, name: 'Portal do cliente', desc: 'Guias, certidões e relatórios num só lugar, com acesso pelo celular.' },
        onboarding: { fase: 2, name: 'Onboarding digital', desc: 'Contrato com assinatura eletrônica, cadastro e checklist de abertura sem papel.' },
        ia: { fase: 2, name: 'IA treinada nas regras do escritório', desc: 'Responde dúvidas fiscais comuns com a linguagem do escritório e sabe quando chamar um contador.' },
        integracao: { fase: 2, name: 'Integração com o sistema contábil', desc: 'Guias e prazos saem do sistema que vocês já usam direto para o cliente.' },
        crm: { fase: 2, name: 'Painel comercial', desc: 'Leads, simulações, reuniões e propostas em aberto numa tela, com taxa de conversão.', demo: 'panel' }
    }
};

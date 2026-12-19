/* Roteiro do Consultor WiserTech para escritórios de advocacia */
window.PROPOSTA = {
    publico: 'escritórios de advocacia', seu: 'seu escritório', umNegocio: 'um escritório de advocacia',
    askEmpresa: 'Qual o nome do escritório?', placeholderEmpresa: 'Nome do escritório',
    unidadeVolume: 'contatos novos', unidadeGanho: 'casos fechados', labelTicket: 'honorário médio',
    defaults: { volume: 25, ticket: 3500, lost: 0.3, conversion: 0.2, minutes: 15 },
    steps: [
        {
            id: 'areas', type: 'multi', perfil: 'Áreas de atuação', ask: 'Em quais áreas o escritório atua?',
            options: [
                { v: 'trab', l: 'Trabalhista' }, { v: 'prev', l: 'Previdenciário' }, { v: 'fam', l: 'Família e sucessões' },
                { v: 'cons', l: 'Consumidor e cível' }, { v: 'emp', l: 'Empresarial e tributário', mods: ['portal'] }, { v: 'crim', l: 'Criminal' }
            ]
        },
        {
            id: 'equipe', type: 'single', perfil: 'Equipe', ask: 'Qual o tamanho da equipe?',
            options: [{ v: 'solo', l: 'Advogado(a) solo' }, { v: 'peq', l: 'De 2 a 5 pessoas' }, { v: 'med', l: 'De 6 a 15 pessoas' }, { v: 'gde', l: 'Mais de 15 pessoas' }],
            reply: function (v) { return v === 'solo' ? 'Quem advoga sozinho perde clientes enquanto está em audiência. Automação aqui é quase um sócio a mais.' : 'Com equipe, o ganho grande está em distribuir cada caso para quem cuida daquela área, sem triagem manual.'; }
        },
        {
            id: 'dores', type: 'multi', ask: 'O que mais toma tempo ou faz o escritório perder clientes?',
            options: [
                { v: 'curiosos', l: 'Muita consulta curiosa que não vira contrato', pain: 'Tempo de advogado gasto com casos sem viabilidade ou fora da área.', mods: ['triagem', 'ia'] },
                { v: 'andamento', l: 'Cliente liga toda hora perguntando do processo', pain: 'Equipe interrompida por pedidos de andamento processual.', mods: ['andamento', 'portal'] },
                { v: 'whats', l: 'WhatsApp do escritório lotado e desorganizado', pain: 'WhatsApp sem fila, sem histórico e sem responsável por conversa.', mods: ['assistente', 'crm'] },
                { v: 'agenda', l: 'Marcar consulta exige várias mensagens', pain: 'Marcar uma consulta leva várias mensagens de ida e volta.', mods: ['agenda'] },
                { v: 'docs', l: 'Coletar documentos e procuração demora', pain: 'Início do caso atrasa esperando documentos, contrato e procuração assinados.', mods: ['docs', 'assinatura'] },
                { v: 'indicacao', l: 'Dependemos só de indicação', pain: 'Captação depende só de indicação; o site não gera consultas.', mods: ['triagem', 'agenda'] }
            ]
        },
        {
            id: 'volume', type: 'single', role: 'volume', perfil: 'Contatos novos por mês', ask: 'Quantos possíveis clientes procuram o escritório por mês?',
            options: [{ v: 'a', l: 'Até 15', n: 10 }, { v: 'b', l: 'De 15 a 40', n: 25 }, { v: 'c', l: 'De 40 a 100', n: 70 }, { v: 'd', l: 'Mais de 100', n: 130 }]
        },
        {
            id: 'resposta', type: 'single', role: 'lost', perfil: 'Tempo de resposta a contato novo', ask: 'Quanto tempo, em média, um contato novo espera pela primeira resposta?',
            options: [
                { v: 'min', l: 'Minutos', n: 0.1 },
                { v: 'horas', l: 'Algumas horas', n: 0.25 },
                { v: 'dia', l: 'Até o dia seguinte', n: 0.4, pain: 'Contato novo espera até o dia seguinte e procura outro escritório.' },
                { v: 'depende', l: 'Depende de quem estiver livre', n: 0.35, pain: 'Primeira resposta depende de quem estiver livre, sem padrão.', mods: ['assistente'] }
            ]
        },
        {
            id: 'ticket', type: 'single', role: 'ticket', perfil: 'Honorário médio por caso', ask: 'Qual o honorário médio de um caso fechado (contratuais + êxito estimado)?',
            options: [{ v: 'a', l: 'Até R$ 2.000', n: 1500 }, { v: 'b', l: 'De R$ 2.000 a R$ 5.000', n: 3500 }, { v: 'c', l: 'De R$ 5.000 a R$ 15.000', n: 9000 }, { v: 'd', l: 'Acima de R$ 15.000', n: 20000 }]
        }
    ],
    base: ['site', 'assistente'],
    fallback: ['triagem', 'agenda', 'andamento', 'crm'],
    modules: {
        site: { fase: 1, name: 'Site institucional dentro das regras da OAB', desc: 'Áreas de atuação e conteúdo informativo, respeitando o Provimento 205/2021 de publicidade.', demo: '#servicos' },
        assistente: { fase: 1, name: 'Assistente 24h com sigilo', desc: 'Atende fora do horário, identifica a área do caso e encaminha ao advogado responsável.', demo: 'chat' },
        triagem: { fase: 1, name: 'Triagem online de casos', desc: 'O cliente descreve a situação e o escritório recebe área, prazo e prioridade antes da consulta.', demo: '#ferramenta' },
        agenda: { fase: 1, name: 'Agendamento de consultas', desc: 'Presencial ou por vídeo, com link, lista de documentos e lembrete automáticos.', demo: '#agendar' },
        andamento: { fase: 2, name: 'Andamento processual no WhatsApp', desc: 'Cada movimentação relevante vira uma mensagem simples para o cliente, sem ligação.' },
        docs: { fase: 2, name: 'Coleta de documentos online', desc: 'Checklist por tipo de caso e envio pelo celular, com lembretes até completar.' },
        assinatura: { fase: 2, name: 'Contrato e procuração digitais', desc: 'Gerados a partir da triagem e assinados eletronicamente em minutos.' },
        ia: { fase: 2, name: 'IA de pré-análise', desc: 'Resume o relato do cliente, aponta prazos prescricionais e sugere os documentos necessários.' },
        portal: { fase: 2, name: 'Área do cliente', desc: 'Documentos, contratos e andamento em um acesso seguro para clientes empresariais.' },
        crm: { fase: 2, name: 'Painel de casos e honorários', desc: 'Triagens, consultas e honorários potenciais por área, com taxa de conversão.', demo: 'panel' }
    }
};

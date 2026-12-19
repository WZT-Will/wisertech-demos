/* Roteiro do Consultor WiserTech para clínicas odontológicas */
window.PROPOSTA = {
    publico: 'clínicas odontológicas', seu: 'sua clínica', umNegocio: 'um consultório ou clínica odontológica',
    askEmpresa: 'Qual o nome da clínica ou consultório?', placeholderEmpresa: 'Nome da clínica',
    unidadeVolume: 'contatos novos', unidadeGanho: 'tratamentos fechados', labelTicket: 'valor médio de tratamento',
    defaults: { volume: 40, ticket: 1200, lost: 0.5, conversion: 0.3, minutes: 10 },
    steps: [
        {
            id: 'estrutura', type: 'single', perfil: 'Estrutura', ask: 'Como é a estrutura hoje?',
            options: [{ v: 'a', l: 'Consultório com 1 cadeira' }, { v: 'b', l: 'Clínica com 2 ou 3 cadeiras' }, { v: 'c', l: 'Clínica com 4 cadeiras ou mais' }, { v: 'd', l: 'Rede ou mais de uma unidade' }]
        },
        {
            id: 'foco', type: 'multi', perfil: 'Tratamentos de maior valor', ask: 'Quais tratamentos mais trazem faturamento?',
            options: [
                { v: 'impl', l: 'Implantes' }, { v: 'orto', l: 'Ortodontia e alinhadores', mods: ['recall'] }, { v: 'est', l: 'Estética (lentes, clareamento)' },
                { v: 'geral', l: 'Clínica geral' }, { v: 'ped', l: 'Odontopediatria' }, { v: 'urg', l: 'Urgência', mods: ['urgencia'] }
            ],
            reply: function (v) { return v.indexOf('impl') >= 0 || v.indexOf('est') >= 0 ? 'Tratamentos de alto valor têm decisão longa. O segredo é acompanhar o orçamento até o "sim", sem depender da memória da recepção.' : 'Ótimo. Nesse perfil, volume e retorno do paciente são o que mais pesa no faturamento.'; }
        },
        {
            id: 'dores', type: 'multi', ask: 'O que mais acontece no dia a dia da clínica?',
            options: [
                { v: 'orcamento', l: 'Orçamentos apresentados que não fecham', pain: 'Orçamentos de alto valor parados, sem acompanhamento depois da consulta.', mods: ['followup', 'parcelamento'] },
                { v: 'faltas', l: 'Faltas e desmarcações', pain: 'Cadeira vazia por falta ou desmarcação de última hora.', mods: ['lembretes'] },
                { v: 'duvidas', l: 'Muitas dúvidas de convênio e preço no WhatsApp', pain: 'Recepção responde as mesmas dúvidas de convênio e preço o dia todo.', mods: ['assistente'] },
                { v: 'revisao', l: 'Pacientes não voltam para revisão e limpeza', pain: 'Pacientes somem depois do tratamento: revisões e limpezas não acontecem.', mods: ['recall'] },
                { v: 'urgencia', l: 'Urgência fora do horário fica sem resposta', pain: 'Paciente com dor fora do horário procura outra clínica.', mods: ['urgencia', 'assistente'] },
                { v: 'novos', l: 'Poucos pacientes novos pela internet', pain: 'Poucos pacientes novos vindos do Google e do Instagram.', mods: ['orcamento'] }
            ]
        },
        {
            id: 'volume', type: 'single', role: 'volume', perfil: 'Contatos novos por mês', ask: 'Quantos contatos de pacientes novos chegam por mês?',
            options: [{ v: 'a', l: 'Até 20', n: 15 }, { v: 'b', l: 'De 20 a 60', n: 40 }, { v: 'c', l: 'De 60 a 150', n: 100 }, { v: 'd', l: 'Mais de 150', n: 180 }]
        },
        {
            id: 'fechamento', type: 'single', role: 'lost', perfil: 'De 10 orçamentos, fecham', ask: 'De cada 10 orçamentos apresentados, quantos viram tratamento?',
            options: [
                { v: 'a', l: '7 ou mais', n: 0.25 },
                { v: 'b', l: 'De 4 a 6', n: 0.5 },
                { v: 'c', l: '3 ou menos', n: 0.7, pain: 'Mais da metade dos orçamentos não vira tratamento.' },
                { v: 'd', l: 'Não acompanho', n: 0.55, pain: 'Não há acompanhamento da taxa de fechamento de orçamentos.', mods: ['crm'] }
            ]
        },
        {
            id: 'ticket', type: 'single', role: 'ticket', perfil: 'Valor médio de tratamento', ask: 'Qual o valor médio de um tratamento fechado?',
            options: [{ v: 'a', l: 'Até R$ 500', n: 400 }, { v: 'b', l: 'De R$ 500 a R$ 2.000', n: 1200 }, { v: 'c', l: 'De R$ 2.000 a R$ 8.000', n: 4500 }, { v: 'd', l: 'Acima de R$ 8.000', n: 10000 }]
        }
    ],
    base: ['site', 'agenda', 'assistente'],
    fallback: ['lembretes', 'orcamento', 'followup', 'crm'],
    modules: {
        site: { fase: 1, name: 'Site da clínica', desc: 'Tratamentos, equipe, convênios e depoimentos, dentro das regras de publicidade do CFO.', demo: '#servicos' },
        agenda: { fase: 1, name: 'Agenda online', desc: 'O paciente marca avaliação no horário livre de cada dentista, sem ligar.', demo: '#agendar' },
        assistente: { fase: 1, name: 'Assistente 24h no WhatsApp', desc: 'Responde convênio, preço de avaliação e localização, e agenda direto.', demo: 'chat' },
        lembretes: { fase: 1, name: 'Confirmação e lembrete automáticos', desc: 'Confirmação 24h antes e lista de espera para preencher a cadeira que vagar.' },
        orcamento: { fase: 1, name: 'Orçamento online', desc: 'Estimativa de valor e parcelamento antes da consulta, que já chega qualificada.', demo: '#ferramenta' },
        followup: { fase: 2, name: 'Follow-up de orçamentos', desc: 'Sequência de mensagens para quem levou o orçamento, com respostas a objeções e retorno do dentista.' },
        parcelamento: { fase: 2, name: 'Parcelamento e cobrança pelo WhatsApp', desc: 'Link de pagamento, boleto ou Pix por parcela, com lembrete antes do vencimento.' },
        recall: { fase: 2, name: 'Recall de revisões e manutenções', desc: 'Avisos automáticos de limpeza a cada 6 meses e de manutenção da ortodontia.' },
        urgencia: { fase: 2, name: 'Encaixe de urgência', desc: 'Paciente com dor descreve o caso e recebe o primeiro horário disponível do dia.' },
        crm: { fase: 2, name: 'Painel da clínica', desc: 'Orçamentos em aberto, taxa de fechamento, faltas e faturamento previsto.', demo: 'panel' }
    }
};

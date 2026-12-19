/* Roteiro do Consultor WiserTech para clínicas de estética e saúde */
window.PROPOSTA = {
    publico: 'clínicas de estética e saúde', seu: 'sua clínica', umNegocio: 'uma clínica de estética ou saúde',
    askEmpresa: 'Qual o nome da clínica?', placeholderEmpresa: 'Nome da clínica',
    unidadeVolume: 'contatos novos', unidadeGanho: 'pacientes novos', labelTicket: 'tíquete médio',
    defaults: { volume: 60, ticket: 550, lost: 0.4, conversion: 0.3, minutes: 8 },
    steps: [
        {
            id: 'tipo', type: 'single', perfil: 'Tipo de clínica', ask: 'Qual é o foco da clínica?',
            options: [
                { v: 'estetica', l: 'Estética facial e corporal' }, { v: 'harmo', l: 'Harmonização e injetáveis' },
                { v: 'derma', l: 'Dermatologia ou medicina' }, { v: 'fisio', l: 'Fisioterapia e bem-estar' }, { v: 'multi', l: 'Multiespecialidade' }
            ]
        },
        {
            id: 'equipe', type: 'single', perfil: 'Profissionais atendendo', ask: 'Quantos profissionais atendem na agenda?',
            options: [{ v: 'a', l: '1 ou 2' }, { v: 'b', l: 'De 3 a 5' }, { v: 'c', l: 'De 6 a 10' }, { v: 'd', l: 'Mais de 10' }],
            reply: function (v) { return v === 'a' ? 'Quando quem atende também responde o WhatsApp, cada mensagem interrompe um procedimento. Vamos tirar isso das suas mãos.' : 'Com várias agendas, o maior ganho costuma ser encher os buracos de horário automaticamente.'; }
        },
        {
            id: 'dores', type: 'multi', ask: 'Quais destas situações acontecem na clínica?',
            options: [
                { v: 'faltas', l: 'Pacientes faltam ou desmarcam em cima da hora', pain: 'Horários vagos por falta e desmarcação de última hora.', mods: ['lembretes', 'agenda'] },
                { v: 'recepcao', l: 'Agendar pelo WhatsApp toma o dia da recepção', pain: 'Recepção presa em trocas de mensagem para marcar cada horário.', mods: ['agenda', 'assistente'] },
                { v: 'preco', l: 'Muita gente pergunta preço e some', pain: 'Quem pergunta preço some sem nenhum acompanhamento.', mods: ['avaliacao', 'followup'] },
                { v: 'retorno', l: 'Pacientes não voltam para manutenção', pain: 'Retornos e manutenções não são lembrados: receita recorrente perdida.', mods: ['recorrencia'] },
                { v: 'pacotes', l: 'Controle de pacotes e sessões é manual', pain: 'Pacotes e sessões controlados em caderno ou planilha.', mods: ['pacotes'] },
                { v: 'insta', l: 'Muito contato no Instagram sem organização', pain: 'Directs do Instagram sem resposta rápida e sem registro.', mods: ['instagram', 'crm'] }
            ]
        },
        {
            id: 'volume', type: 'single', role: 'volume', perfil: 'Contatos novos por mês', ask: 'Quantos contatos novos (WhatsApp, Instagram, site) chegam por mês?',
            options: [{ v: 'a', l: 'Até 30', n: 20 }, { v: 'b', l: 'De 30 a 100', n: 60 }, { v: 'c', l: 'De 100 a 250', n: 170 }, { v: 'd', l: 'Mais de 250', n: 300 }]
        },
        {
            id: 'conversao', type: 'single', role: 'lost', perfil: 'De 10 interessados, agendam', ask: 'De cada 10 pessoas que perguntam preço, quantas chegam a agendar?',
            options: [
                { v: 'a', l: '7 ou mais', n: 0.25 },
                { v: 'b', l: 'De 4 a 6', n: 0.45 },
                { v: 'c', l: '3 ou menos', n: 0.65, pain: 'A maioria dos interessados não chega a agendar avaliação.' },
                { v: 'd', l: 'Não sei dizer', n: 0.45, pain: 'Não há medição de quantos interessados viram pacientes.', mods: ['crm'] }
            ]
        },
        {
            id: 'ticket', type: 'single', role: 'ticket', perfil: 'Tíquete médio por paciente', ask: 'Quanto um paciente gasta, em média, num tratamento ou pacote?',
            options: [{ v: 'a', l: 'Até R$ 300', n: 250 }, { v: 'b', l: 'De R$ 300 a R$ 800', n: 550 }, { v: 'c', l: 'De R$ 800 a R$ 2.000', n: 1400 }, { v: 'd', l: 'Acima de R$ 2.000', n: 2800 }]
        }
    ],
    base: ['site', 'agenda', 'assistente'],
    fallback: ['lembretes', 'avaliacao', 'recorrencia', 'crm'],
    modules: {
        site: { fase: 1, name: 'Site com a cara da clínica', desc: 'Tratamentos, antes e depois (dentro das regras do conselho) e depoimentos, feito para agendar.', demo: '#servicos' },
        agenda: { fase: 1, name: 'Agenda online em tempo real', desc: 'O paciente escolhe procedimento, profissional e horário livre, sem passar pela recepção.', demo: '#agendar' },
        assistente: { fase: 1, name: 'Assistente 24h no WhatsApp', desc: 'Tira dúvidas de preço, preparo e pós, e agenda na hora, inclusive de madrugada.', demo: 'chat' },
        lembretes: { fase: 1, name: 'Confirmação e lembrete automáticos', desc: 'Pedido de confirmação 24h antes; se desmarcar, a vaga é oferecida para a lista de espera.' },
        avaliacao: { fase: 1, name: 'Avaliação online', desc: 'O interessado responde algumas perguntas e recebe uma sugestão de protocolo com valor e parcelamento.', demo: '#ferramenta' },
        followup: { fase: 2, name: 'Follow-up de quem não agendou', desc: 'Mensagens automáticas em 1, 3 e 7 dias com condição especial para quem pediu preço.' },
        recorrencia: { fase: 2, name: 'Retornos e manutenções programados', desc: 'A clínica avisa sozinha quando é hora do retoque, da manutenção ou da próxima sessão.' },
        pacotes: { fase: 2, name: 'Controle de pacotes e sessões', desc: 'Saldo de sessões por paciente, com aviso quando o pacote está acabando.' },
        instagram: { fase: 2, name: 'Atendimento do Instagram integrado', desc: 'Directs entram na mesma fila do WhatsApp, com resposta automática e histórico.' },
        crm: { fase: 2, name: 'Painel da clínica', desc: 'Agendamentos, faltas, avaliações e faturamento previsto do mês numa tela.', demo: 'panel' }
    }
};

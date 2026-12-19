/* Demo: Comércio — vitrine digital premium (sem carrinho), com 4 segmentos de exemplo.
   Troque pelo endereço: ?segmento=moda | casa | joias | gourmet
   Fotos e vídeos: Pexels (licença livre para uso comercial). Lojas e produtos são fictícios. */
(function () {
    var SEGMENTS = [['moda', 'Moda e acessórios'], ['casa', 'Casa e decoração'], ['joias', 'Joias e relógios'], ['gourmet', 'Empório gourmet']];
    function px(id, w) { return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=' + (w || 1200); }

    var DATA = {
        /* ------------------------------------------------------------------ */
        moda: {
            brand: { name: 'Atelier Aurora', initials: 'AA', tagline: 'Moda autoral e acessórios', accent: '#9a3412', accentSoft: '#fff7ed' },
            hero: {
                eyebrow: 'Coleção Terracota · feita em {cidade}', title: 'Peças que contam história, para vestir todos os dias.',
                subtitle: 'Conheça cada peça de perto: fotos em detalhe, vídeos e medidas. Gostou? Salve na sua seleção e fale com a gente pelo WhatsApp.',
                images: [px(10689371), px(8386651, 700)], badge: 'Novidades toda quinta-feira'
            },
            stats: [['+120', 'peças na coleção'], ['4,9 ★', 'em 860 avaliações'], ['30 dias', 'para troca']],
            collections: ['Roupas', 'Bolsas', 'Calçados', 'Acessórios'],
            products: [
                { id: 'vestido', col: 'Roupas', name: 'Vestido Terracota', line: 'Linho com viscose, midi', imgs: [8053683, 18444202], video: 'moda-1', tag: 'Novidade', price: 'R$ 389', installments: 'ou 3x de R$ 129,67 sem juros', options: ['Tamanho', ['P', 'M', 'G', 'GG']], details: [['Tecido', 'Linho com viscose'], ['Modelagem', 'Midi, alças reguláveis'], ['Cuidados', 'Lavar à mão, secar à sombra'], ['Produção', 'Ateliê próprio']], stock: 'Pronta entrega · últimas 3 peças', value: 389, desc: 'Leve e fresco, com caimento solto e tom terroso que combina com tudo. Feito em pequena tiragem no nosso ateliê.' },
                { id: 'bolsa', col: 'Bolsas', name: 'Bolsa Estruturada Caramelo', line: 'Couro legítimo, alça removível', imgs: [8502484, 5717972, 22434771], video: 'moda-2', tag: 'Peça-assinatura', price: 'R$ 549', installments: 'ou 5x de R$ 109,80 sem juros', options: ['Cor', ['Caramelo', 'Preto', 'Off-white']], details: [['Material', 'Couro bovino legítimo'], ['Medidas', '28 × 22 × 12 cm'], ['Forro', 'Algodão cru'], ['Garantia', '1 ano nas ferragens']], stock: 'Pronta entrega', value: 549, desc: 'Estrutura firme, divisórias internas e alça transversal removível. Do trabalho ao jantar sem trocar de bolsa.' },
                { id: 'tenis', col: 'Calçados', name: 'Tênis Couro Branco', line: 'Solado em borracha natural', imgs: [35618110, 7193625], video: 'moda-3', price: 'R$ 459', installments: 'ou 4x de R$ 114,75 sem juros', options: ['Número', ['34', '35', '36', '37', '38', '39', '40']], details: [['Cabedal', 'Couro com acabamento acetinado'], ['Palmilha', 'Látex antibacteriana'], ['Solado', 'Borracha natural costurada'], ['Fôrma', 'Normal (use seu número)']], stock: 'Pronta entrega', value: 459, desc: 'O branco que combina com tudo, com conforto de quem passa o dia em pé.' },
                { id: 'jaqueta', col: 'Roupas', name: 'Jaqueta Jeans Oversized', line: 'Lavagem estonada média', imgs: [3595231, 3427560], price: 'R$ 329', installments: 'ou 3x de R$ 109,67 sem juros', options: ['Tamanho', ['P', 'M', 'G']], details: [['Tecido', 'Jeans 100% algodão'], ['Modelagem', 'Oversized, unissex'], ['Bolsos', '4 bolsos funcionais']], stock: 'Pronta entrega', value: 329, desc: 'A terceira peça que transforma qualquer look. Modelagem ampla, unissex, com botões de metal envelhecido.' },
                { id: 'chapeu', col: 'Acessórios', name: 'Chapéu de Palha Natural', line: 'Aba larga, faixa em gorgurão', imgs: [18487320, 13214672], tag: 'Verão', price: 'R$ 179', details: [['Material', 'Palha natural trançada à mão'], ['Aba', '12 cm'], ['Ajuste', 'Regulador interno']], stock: 'Pronta entrega', value: 179, desc: 'Trançado à mão por artesãs do interior, com faixa preta removível.' },
                { id: 'oculos', col: 'Acessórios', name: 'Óculos Gatinho Tartaruga', line: 'Proteção UV400', imgs: [27353350, 5465834], price: 'R$ 299', options: ['Lente', ['Marrom degradê', 'Fumê']], details: [['Armação', 'Acetato'], ['Lentes', 'Policarbonato UV400'], ['Acompanha', 'Estojo e flanela']], stock: 'Pronta entrega', value: 299, desc: 'Formato gatinho suave, que valoriza o rosto sem exagero.' }
            ],
            reels: [{ v: 'moda-1', title: 'Coleção Terracota', sub: 'Chegou na loja', product: 'vestido' }, { v: 'moda-2', title: 'A bolsa do dia a dia', sub: 'Couro legítimo', product: 'bolsa' }, { v: 'moda-3', title: 'Conforto o dia todo', sub: 'Tênis de couro', product: 'tenis' }],
            services: [['heart', 'Provador em casa', 'Levamos até 5 peças para você experimentar com calma. Fica só com o que amar.'], ['tool', 'Ajustes no ateliê', 'Barra, cintura e manga ajustadas em até 3 dias.'], ['user', 'Consultoria de estilo', 'Uma hora com nossa stylist para montar looks com o que você já tem.'], ['truck', 'Entrega e retirada', 'Receba em casa ou retire na loja em 2 horas.'], ['shield', 'Troca fácil', '30 dias para trocar, sem burocracia.'], ['chat', 'Atendimento no WhatsApp', 'Mais fotos, medidas e vídeo da peça na hora.']],
            visit: { title: 'Agende um atendimento exclusivo', subtitle: 'Separamos as peças no seu tamanho antes de você chegar.', services: [['Atendimento com hora marcada', '45 min', 'Gratuito', 600], ['Consultoria de estilo', '1 h', 'R$ 250', 900], ['Provador em casa', '1 h', 'Gratuito', 800]] },
            faq: [['Vocês têm loja física?', 'Sim, e você pode agendar um horário para ser atendida com as peças já separadas.'], ['Como sei meu tamanho?', 'Cada peça tem medidas na ficha. Pelo WhatsApp, mandamos vídeo vestindo e tiramos dúvidas.'], ['Posso reservar uma peça?', 'Pode! Toque em "Tenho interesse" e escolha "Reservar por 24h".'], ['Como funciona a troca?', 'Até 30 dias, na loja ou pelos Correios, com etiqueta.']],
            seed: [['interesse', 'Juliana M.', 'Vestido Terracota (M) · Reservar por 24h', '(31) 9••••-2210 · pela vitrine', 389, 9], ['selecao', 'Paula R.', 'Seleção com 3 peças', '(31) 9••••-7744 · Bolsa, Tênis, Óculos', 1307, 35], ['agenda', 'Beatriz L.', 'Atendimento com hora marcada', 'sáb, 10:00', 600, 80], ['interesse', 'Carla D.', 'Bolsa Estruturada (Preto) · Receber mais fotos', '(31) 9••••-0912 · pela vitrine', 549, 140]],
            ticket: 420
        },
        /* ------------------------------------------------------------------ */
        casa: {
            brand: { name: 'Casa Lume', initials: 'CL', tagline: 'Móveis e objetos de decoração', accent: '#4d7c0f', accentSoft: '#f7fee7' },
            hero: {
                eyebrow: 'Showroom em {cidade}', title: 'Móveis e objetos para uma casa com mais luz e calma.',
                subtitle: 'Veja cada peça em ambiente, com medidas, acabamentos e vídeos. Monte sua seleção e receba uma sugestão de composição pelo WhatsApp.',
                images: [px(29012619), px(7119222, 700)], badge: 'Projeto de composição gratuito'
            },
            stats: [['+300', 'peças no showroom'], ['25 dias', 'prazo médio de produção'], ['12x', 'sem juros']],
            collections: ['Móveis', 'Iluminação', 'Objetos', 'Têxteis'],
            products: [
                { id: 'poltrona', col: 'Móveis', name: 'Poltrona Cleo', line: 'Madeira maciça e veludo', imgs: [12212553, 7195580], tag: 'Design autoral', price: 'A partir de R$ 2.890', installments: 'em até 12x sem juros', options: ['Tecido', ['Veludo vinho', 'Linho cru', 'Bouclé']], details: [['Estrutura', 'Madeira maciça de reflorestamento'], ['Medidas', '78 × 82 × 80 cm'], ['Assento', 'Espuma D33 com plumas'], ['Garantia', '5 anos na estrutura']], stock: 'Sob encomenda · 25 dias úteis', value: 2890, desc: 'Curvas suaves e encosto envolvente. Produzida sob encomenda no tecido e na cor que você escolher.' },
                { id: 'sofa', col: 'Móveis', name: 'Sofá Nuvem 3 lugares', line: 'Linho, almofadas soltas', imgs: [29012619, 7218188], price: 'A partir de R$ 6.900', installments: 'em até 12x sem juros', options: ['Largura', ['2,10 m', '2,40 m', '2,70 m']], details: [['Revestimento', 'Linho lavado removível'], ['Profundidade', '1,05 m'], ['Pés', 'Madeira freijó'], ['Garantia', '5 anos na estrutura']], stock: 'Sob encomenda · 30 dias úteis', value: 6900, desc: 'Profundo, macio e com capa removível para lavar. Feito na medida da sua sala.' },
                { id: 'mesa', col: 'Móveis', name: 'Mesa de Jantar Freijó', line: 'Tampo em madeira maciça', imgs: [6748972, 7180275], price: 'A partir de R$ 3.450', installments: 'em até 12x sem juros', options: ['Tamanho', ['4 lugares', '6 lugares', '8 lugares']], details: [['Madeira', 'Freijó maciço'], ['Acabamento', 'Verniz fosco à base d’água'], ['Altura', '76 cm']], stock: 'Sob encomenda · 25 dias úteis', value: 3450, desc: 'Veios aparentes e cantos arredondados. Uma mesa para durar gerações.' },
                { id: 'pendente', col: 'Iluminação', name: 'Pendente Ripado', line: 'Madeira e luz quente', imgs: [40493750, 33792074], video: 'casa-1', tag: 'Novidade', price: 'R$ 690', options: ['Acabamento', ['Natural', 'Imbuia']], details: [['Diâmetro', '32 cm'], ['Lâmpada', 'E27, LED 2700K'], ['Cabo', '1,5 m regulável']], stock: 'Pronta entrega', value: 690, desc: 'Luz filtrada pelas ripas, que desenha sombras suaves na parede.' },
                { id: 'vasos', col: 'Objetos', name: 'Vasos em Cerâmica', line: 'Feitos à mão, par', imgs: [7119222, 33126633], video: 'casa-2', tag: 'Feito à mão', price: 'R$ 240 o par', details: [['Material', 'Cerâmica de alta temperatura'], ['Alturas', '28 cm e 22 cm'], ['Origem', 'Ateliê parceiro']], stock: 'Pronta entrega · peças únicas', value: 240, desc: 'Cada peça tem textura e tom únicos, torneadas à mão por ceramistas.' },
                { id: 'almofadas', col: 'Têxteis', name: 'Almofadas Linho', line: 'Capa removível, refil de plumas', imgs: [4635231, 7218188], video: 'casa-3', price: 'R$ 149 cada', options: ['Cor', ['Areia', 'Mostarda', 'Grafite']], details: [['Tamanho', '50 × 50 cm'], ['Tecido', 'Linho com algodão'], ['Refil', 'Plumas sintéticas']], stock: 'Pronta entrega', value: 149, desc: 'Combine cores e texturas: mandamos sugestões de composição para o seu sofá.' }
            ],
            reels: [{ v: 'casa-1', title: 'Luz que muda o ambiente', sub: 'Pendente Ripado', product: 'pendente' }, { v: 'casa-2', title: 'Cerâmica feita à mão', sub: 'Do ateliê para a sua casa', product: 'vasos' }, { v: 'casa-3', title: 'Detalhes que acolhem', sub: 'Têxteis e aromas', product: 'almofadas' }],
            services: [['home', 'Projeto de composição', 'Mande fotos e medidas do ambiente e receba uma sugestão de composição.'], ['tool', 'Sob medida', 'Móveis produzidos no tamanho, tecido e acabamento que você escolher.'], ['truck', 'Entrega e montagem', 'Equipe própria, com hora marcada.'], ['user', 'Visita ao showroom', 'Atendimento com hora marcada para ver texturas e cores ao vivo.'], ['shield', 'Garantia de 5 anos', 'Na estrutura de todos os móveis de fabricação própria.'], ['chat', 'Atendimento no WhatsApp', 'Mais fotos, vídeos e amostras de tecido.']],
            visit: { title: 'Agende uma visita ao showroom', subtitle: 'Separamos as peças e amostras de tecido do seu interesse.', services: [['Visita ao showroom', '1 h', 'Gratuito', 3000], ['Consultoria de decoração', '1 h 30', 'R$ 350', 5000], ['Visita técnica (medidas)', '1 h', 'Gratuito', 4000]] },
            faq: [['Os preços são fixos?', 'Os valores começam no preço indicado e variam com tamanho e tecido. Mandamos o orçamento exato pelo WhatsApp.'], ['Fazem sob medida?', 'Sim. Quase todos os móveis são produzidos sob encomenda, no tamanho que você precisa.'], ['Qual o prazo?', 'Peças de pronta entrega saem em até 3 dias; sob encomenda, de 25 a 30 dias úteis.'], ['Posso ver os tecidos?', 'Pode. Agende uma visita ou peça amostras em casa.']],
            seed: [['interesse', 'Renato e Lia', 'Sofá Nuvem (2,40 m) · Quero ver na loja', '(31) 9••••-5520 · pela vitrine', 6900, 15], ['selecao', 'Marina T.', 'Seleção com 4 peças', '(31) 9••••-1180 · Poltrona, Pendente, Vasos…', 4919, 50], ['agenda', 'Sérgio A.', 'Visita técnica (medidas)', 'qui, 14:00', 4000, 120], ['interesse', 'Ana Paula', 'Mesa de Jantar (6 lugares) · Saber o prazo', '(31) 9••••-3301 · pela vitrine', 3450, 200]],
            ticket: 3200
        },
        /* ------------------------------------------------------------------ */
        joias: {
            brand: { name: 'Lírio Joalheria', initials: 'LJ', tagline: 'Joias em ouro 18k e prata 925', accent: '#854d0e', accentSoft: '#fefce8' },
            hero: {
                eyebrow: 'Joalheria em {cidade} desde 1998', title: 'Joias feitas para marcar os seus momentos.',
                subtitle: 'Veja cada peça em detalhe, com vídeo e certificado. Os valores são passados no atendimento, com condições especiais e gravação gratuita.',
                images: [px(7679718), px(4735885, 700)], badge: 'Gravação gratuita em alianças'
            },
            stats: [['Ouro 18k', 'certificado'], ['+25 anos', 'de tradição'], ['Garantia', 'vitalícia no polimento']],
            collections: ['Anéis', 'Colares', 'Brincos', 'Pulseiras e relógios'],
            priceFallback: 'Valor sob consulta',
            products: [
                { id: 'solitario', col: 'Anéis', name: 'Anel Solitário Lírio', line: 'Ouro 18k e diamante', imgs: [28933799], video: 'joias-3', tag: 'Noivado', options: ['Aro', ['12', '14', '16', '18', 'Sob medida']], details: [['Metal', 'Ouro amarelo 18k'], ['Pedra', 'Diamante 0,30 ct'], ['Certificado', 'Acompanha laudo'], ['Gravação', 'Interna, gratuita']], stock: 'Sob encomenda · 15 dias', value: 6800, desc: 'Garras finas que deixam o diamante em evidência. Feito no aro exato, com gravação interna.' },
                { id: 'aliancas', col: 'Anéis', name: 'Par de Alianças Clássicas', line: 'Ouro 18k, 4 mm', imgs: [9080072, 17261921], tag: 'Mais procurado', options: ['Acabamento', ['Polido', 'Fosco', 'Diamantado']], details: [['Metal', 'Ouro 18k'], ['Largura', '4 mm'], ['Gravação', 'Nomes e data, gratuita'], ['Prazo', '7 dias úteis']], stock: 'Sob encomenda · 7 dias', value: 4200, desc: 'Conforto anatômico e acabamento à sua escolha. Gravação dos nomes e da data inclusa.' },
                { id: 'colar', col: 'Colares', name: 'Colar Medalha Sol', line: 'Ouro 18k, corrente veneziana', imgs: [4889719, 4735885, 13924051], video: 'joias-1', tag: 'Novidade', options: ['Corrente', ['40 cm', '45 cm', '50 cm']], details: [['Metal', 'Ouro amarelo 18k'], ['Medalha', '14 mm'], ['Fecho', 'Lagosta reforçado']], stock: 'Pronta entrega', value: 2400, desc: 'Delicado para o dia a dia, com brilho que aparece em cada movimento.' },
                { id: 'brincos', col: 'Brincos', name: 'Brincos Halo', line: 'Prata 925 e zircônias', imgs: [5370644, 15785528, 5370642], details: [['Metal', 'Prata 925 com banho de ródio'], ['Pedras', 'Zircônias lapidação brilhante'], ['Tarraxa', 'Rosca de segurança']], stock: 'Pronta entrega', value: 890, desc: 'Um ponto de luz para festas e para o dia a dia. Leves e confortáveis.' },
                { id: 'bracelete', col: 'Pulseiras e relógios', name: 'Bracelete Martelado', line: 'Ouro 18k, textura artesanal', imgs: [37485307, 14509640], details: [['Metal', 'Ouro amarelo 18k'], ['Largura', '6 mm'], ['Tamanho', 'Ajustável']], stock: 'Pronta entrega · peça única', value: 3900, desc: 'Textura martelada à mão, que reflete a luz de um jeito diferente em cada ângulo.' },
                { id: 'relogio', col: 'Pulseiras e relógios', name: 'Relógio Clássico Mesh', line: 'Aço, pulseira milanesa', imgs: [1190830, 8421804], video: 'joias-2', details: [['Caixa', 'Aço inoxidável, 36 mm'], ['Máquina', 'Quartzo'], ['Resistência', '5 ATM'], ['Garantia', '2 anos']], stock: 'Pronta entrega', value: 1800, desc: 'Minimalista e atemporal, com pulseira milanesa de ajuste fácil.' }
            ],
            reels: [{ v: 'joias-1', title: 'Brilho em movimento', sub: 'Coleção Sol', product: 'colar' }, { v: 'joias-2', title: 'O relógio que combina com tudo', sub: 'Clássico Mesh', product: 'relogio' }, { v: 'joias-3', title: 'Para o grande pedido', sub: 'Solitário Lírio', product: 'solitario' }],
            services: [['star', 'Joias sob medida', 'Criamos a peça com você, do desenho à entrega.'], ['tool', 'Ourivesaria', 'Ajuste de aro, solda, polimento e troca de pedras.'], ['shield', 'Certificado e garantia', 'Laudo das pedras e garantia vitalícia no polimento.'], ['user', 'Atendimento reservado', 'Sala privativa com hora marcada.'], ['tag', 'Gravação gratuita', 'Em alianças e medalhas.'], ['chat', 'Atendimento no WhatsApp', 'Vídeos das peças e valores com discrição.']],
            visit: { title: 'Agende um atendimento reservado', subtitle: 'Sala privativa e as peças do seu interesse separadas.', services: [['Atendimento reservado', '45 min', 'Gratuito', 4000], ['Criação de joia sob medida', '1 h', 'Gratuito', 7000], ['Escolha de alianças', '1 h', 'Gratuito', 4200]] },
            faq: [['Por que os preços não aparecem?', 'O valor depende de aro, acabamento e cotação do ouro. Passamos na hora, pelo WhatsApp, com as condições do dia.'], ['As joias têm certificado?', 'Sim. Todas as peças em ouro e com pedras acompanham certificado.'], ['Fazem sob medida?', 'Sim, desenhamos a joia com você e mostramos o projeto antes de produzir.'], ['Posso parcelar?', 'Em até 10x sem juros no cartão.']],
            seed: [['interesse', 'Rodrigo F.', 'Anel Solitário (aro 14) · Saber o preço', '(31) 9••••-4021 · pela vitrine', 6800, 7], ['agenda', 'Camila e Diego', 'Escolha de alianças', 'sex, 18:00', 4200, 45], ['selecao', 'Helena B.', 'Seleção com 2 peças', '(31) 9••••-8890 · Colar Sol, Brincos Halo', 3290, 110], ['interesse', 'Márcia O.', 'Bracelete Martelado · Quero ver na loja', '(31) 9••••-1276 · pela vitrine', 3900, 240]],
            ticket: 3500
        },
        /* ------------------------------------------------------------------ */
        gourmet: {
            brand: { name: 'Empório Santa Rita', initials: 'ES', tagline: 'Queijos, cafés e delícias de Minas', accent: '#15803d', accentSoft: '#f0fdf4' },
            hero: {
                eyebrow: 'Empório em {cidade}', title: 'O melhor de Minas, escolhido a dedo para a sua mesa.',
                subtitle: 'Conheça a origem de cada produto, quem produz e como servir. Monte sua seleção e receba em casa ou retire na loja.',
                images: [px(27355656), px(36570893, 700)], badge: 'Cestas montadas sob encomenda'
            },
            stats: [['+40', 'pequenos produtores'], ['Seleção', 'semanal de queijos'], ['2 h', 'para retirar']],
            collections: ['Queijos', 'Cafés', 'Padaria', 'Mercearia fina'],
            products: [
                { id: 'canastra', col: 'Queijos', name: 'Queijo Canastra Meia-Cura', line: 'Serra da Canastra, 21 dias', imgs: [36570893, 13079969, 10560868], video: 'gourmet-1', tag: 'Premiado', price: 'R$ 89 · peça de 1 kg', options: ['Tamanho', ['Peça inteira', 'Meia peça']], details: [['Produtor', 'Queijaria familiar da Serra da Canastra'], ['Maturação', '21 dias'], ['Leite', 'Cru, de vacas a pasto'], ['Harmoniza', 'Café coado e doce de leite']], stock: 'Disponível · nova fornada na sexta', value: 89, desc: 'Casca fina, massa amanteigada e um leve picante no final. Premiado em concurso regional.' },
                { id: 'cafe', col: 'Cafés', name: 'Café Especial Sul de Minas', line: 'Torra média, 86 pontos', imgs: [33015766, 19162213, 14807211], video: 'gourmet-2', price: 'R$ 42 · 250 g', options: ['Moagem', ['Em grãos', 'Coado', 'Espresso']], details: [['Origem', 'Sul de Minas'], ['Variedade', 'Bourbon amarelo'], ['Notas', 'Caramelo, laranja e chocolate'], ['Torra', 'Semanal, na loja']], stock: 'Torrado nesta semana', value: 42, desc: 'Doce e encorpado, torrado toda semana para chegar fresco na sua xícara.' },
                { id: 'pao', col: 'Padaria', name: 'Pão de Fermentação Natural', line: 'Levain de 48 horas', imgs: [8633662, 35815220, 10024751], video: 'gourmet-3', tag: 'Sai às 7h', price: 'R$ 28', options: ['Sabor', ['Tradicional', 'Integral', 'Azeitona']], details: [['Fermentação', '48 horas, levain próprio'], ['Farinha', 'Orgânica'], ['Peso', 'Aprox. 800 g']], stock: 'Reserve até as 18h do dia anterior', value: 28, desc: 'Casca crocante, miolo úmido e aquele aroma de padaria de verdade.' },
                { id: 'mel', col: 'Mercearia fina', name: 'Mel Silvestre Puro', line: 'Florada do cerrado', imgs: [4921856, 13246534, 5719608], price: 'R$ 36 · 500 g', details: [['Apiário', 'Serra do Cipó'], ['Florada', 'Silvestre do cerrado'], ['Processo', 'Sem aquecimento']], stock: 'Disponível', value: 36, desc: 'Cru e sem aditivos, com sabor floral que muda a cada safra.' },
                { id: 'vinhos', col: 'Mercearia fina', name: 'Seleção de Tintos', line: 'Curadoria do mês', imgs: [5004027, 17313073], price: 'A partir de R$ 89', details: [['Curadoria', 'Sommelier da casa'], ['Harmoniza', 'Queijos curados e embutidos'], ['Kit', 'Monte o seu com 3 ou 6 garrafas']], stock: 'Disponível', value: 129, desc: 'Rótulos escolhidos para combinar com os queijos da semana. Pergunte pelo kit.' },
                { id: 'chocolate', col: 'Mercearia fina', name: 'Chocolate 70% Cacau', line: 'Bean to bar, cacau baiano', imgs: [4110097, 6167328], price: 'R$ 24 · 80 g', details: [['Cacau', 'Sul da Bahia'], ['Ingredientes', 'Cacau e açúcar orgânico'], ['Feito por', 'Chocolataria artesanal parceira']], stock: 'Disponível', value: 24, desc: 'Intenso e frutado, só com dois ingredientes.' }
            ],
            reels: [{ v: 'gourmet-1', title: 'Tábua da semana', sub: 'Queijos selecionados', product: 'canastra' }, { v: 'gourmet-2', title: 'Café coado na hora', sub: 'Sul de Minas, 86 pontos', product: 'cafe' }, { v: 'gourmet-3', title: 'Pão saindo do forno', sub: 'Todo dia às 7h', product: 'pao' }],
            services: [['heart', 'Cestas sob encomenda', 'Montamos cestas de presente com cartão personalizado.'], ['user', 'Degustação', 'Toda sexta, das 17h às 20h, com produtores convidados.'], ['truck', 'Entrega e retirada', 'Receba em casa ou retire em 2 horas.'], ['star', 'Clube do queijo', 'Uma seleção diferente todo mês, na sua casa.'], ['tag', 'Origem garantida', 'Conhecemos cada produtor pessoalmente.'], ['chat', 'Atendimento no WhatsApp', 'Dicas de harmonização e reservas.']],
            visit: { title: 'Agende uma degustação', subtitle: 'Para você ou para presentear: mesa reservada e seleção da semana.', services: [['Degustação de queijos', '1 h', 'R$ 60 por pessoa', 120], ['Montagem de cesta presente', '30 min', 'Gratuito', 250], ['Retirada com hora marcada', '15 min', 'Gratuito', 90]] },
            faq: [['Vocês entregam?', 'Sim, em até 2 horas na região central, ou retire na loja.'], ['Os produtos são artesanais?', 'Sim, de pequenos produtores que visitamos pessoalmente.'], ['Fazem cestas de presente?', 'Fazemos, sob encomenda, com cartão personalizado.'], ['Posso reservar pão?', 'Pode, até as 18h do dia anterior pelo WhatsApp.']],
            seed: [['interesse', 'Lúcia A.', 'Queijo Canastra (peça inteira) · Reservar por 24h', '(31) 9••••-6612 · pela vitrine', 89, 12], ['selecao', 'Felipe R.', 'Seleção com 4 itens', '(31) 9••••-2048 · Canastra, Café, Mel…', 191, 38], ['agenda', 'Grupo Amigas do Vinho', 'Degustação de queijos', 'sex, 18:00', 480, 95], ['interesse', 'Empresa Alfa', 'Cestas presente · Saber o preço', '(31) 9••••-7730 · 20 cestas', 5000, 180]],
            ticket: 160
        }
    };

    var key = new URLSearchParams(location.search).get('segmento');
    if (!DATA[key]) { key = 'moda'; }
    var D = DATA[key], b = D.brand;

    window.DEMO = {
        slug: 'comercio',
        segment: key,
        segments: SEGMENTS,
        niche: 'Comércio',
        brand: { name: b.name, initials: b.initials, tagline: b.tagline, accent: b.accent, accentSoft: b.accentSoft, city: 'Belo Horizonte – MG', address: 'Rua Exemplo, 77 – Savassi', hours: 'Seg a sex, 10h às 19h · Sáb, 9h às 14h' },
        hero: { icon: 'star', eyebrow: D.hero.eyebrow, title: D.hero.title, subtitle: D.hero.subtitle, images: D.hero.images, badge: D.hero.badge, cta: 'Ver a coleção', ctaTarget: '#catalogo', secondary: 'Agendar visita', secondaryTarget: '#agendar' },
        stats: D.stats,
        heroCard: { title: '', subtitle: '', rows: [] },
        showcase: {
            nav: 'Coleção', eyebrow: 'Coleção', title: 'Conheça de perto', subtitle: 'Toque em uma peça para ver fotos, vídeo, medidas e detalhes. Salve as favoritas na sua seleção.',
            reelsNav: 'Novidades', reelsTitle: 'Novidades em vídeo', reelsSubtitle: 'Bastidores, detalhes e lançamentos da semana. Toque para assistir.',
            collections: D.collections, products: D.products, reels: D.reels, priceFallback: D.priceFallback,
            note: 'Atendimento pelo WhatsApp com quem conhece cada peça.'
        },
        servicesNav: 'A loja', servicesTitle: 'Mais do que uma vitrine', servicesSubtitle: 'Atendimento de loja de bairro, com a praticidade do celular.',
        services: D.services.map(function (s) { return { icon: s[0], title: s[1], desc: s[2] }; }),
        booking: { nav: 'Visita', title: D.visit.title, subtitle: D.visit.subtitle, saturday: true, serviceLabel: 'Atendimento', services: D.visit.services, slots: ['10:00', '11:00', '13:00', '14:30', '16:00', '17:30'], confirmLabel: 'Confirmar visita', reply: 'Oi, {nome}! Sua visita está confirmada ✨\n{servico}\n{quando}\n{endereco}\n\nVamos deixar tudo separado para você. Se precisar remarcar, é só responder aqui.' },
        chat: {
            agent: 'Atendimento ' + b.name, nudge: 'Quer ver alguma peça em vídeo? Te mando agora.',
            greeting: 'Olá! Boas-vindas ao atendimento {empresa}. Posso mostrar novidades, mandar mais fotos de uma peça ou agendar sua visita. Como posso ajudar?',
            quick: [
                ['Ver novidades', 'As novidades da semana estão na coleção, com vídeo. Toque em uma peça para ver todos os detalhes.', 'catalog'],
                ['Mais fotos de uma peça', 'Claro! Abra a peça e toque em "Tenho interesse": te mandamos mais fotos e vídeo no WhatsApp.', 'catalog'],
                ['Agendar visita', 'Separamos tudo antes de você chegar. Escolha o melhor horário.', 'booking'],
                ['Horário e endereço', 'Estamos na Rua Exemplo, 77 – Savassi. Seg a sex, 10h às 19h, e sáb, 9h às 14h.', null]
            ],
            keywords: [
                [['preco', 'valor', 'quanto', 'custa'], 'Os valores estão na ficha de cada peça; quando aparece "sob consulta", te passamos na hora pelo WhatsApp com as condições do dia.', 'lead'],
                [['entrega', 'frete', 'envia', 'correio'], 'Entregamos na cidade em até 2 horas e enviamos para todo o Brasil.', null],
                [['tamanho', 'medida', 'numero', 'aro'], 'Cada peça tem medidas na ficha. Se preferir, mandamos um vídeo mostrando de perto.', 'catalog'],
                [['reserva', 'reservar', 'separar', 'guardar'], 'Podemos reservar por 24h. Abra a peça e toque em "Tenho interesse".', 'catalog'],
                [['parcel', 'cartao', 'pix', 'pagamento'], 'Aceitamos Pix e cartão, com parcelamento sem juros.', null]
            ],
            handoff: 'Alguém da loja vai te chamar no WhatsApp em instantes.'
        },
        testimonialsTitle: 'Quem conhece, volta',
        testimonials: [
            ['Vi a peça em vídeo, salvei na minha seleção e, quando cheguei na loja, já estava tudo separado.', 'Juliana M.', 'Cliente desde 2021'],
            ['Muito melhor que ficar pedindo foto no direct. Tem tudo: medidas, detalhes e vídeo.', 'Paula R.', 'Comprou pela vitrine'],
            ['Mandei o link da peça para minha irmã decidir comigo. Super prático.', 'Carla D.', 'Presente de aniversário']
        ],
        faq: D.faq,
        dashboard: {
            title: 'Painel da loja', leadValue: D.ticket,
            kpis: [
                { id: 'interesses', label: 'Interesses recebidos no mês', from: 'interesse|lead' },
                { id: 'selecoes', label: 'Seleções enviadas por clientes', from: 'selecao' },
                { id: 'visitas', label: 'Visitas agendadas', from: 'agenda' },
                { id: 'potencial', label: 'Vendas potenciais em atendimento', sum: ['interesse', 'selecao', 'agenda'], money: true }
            ],
            kpiBase: { interesses: 186, selecoes: 47, visitas: 32, potencial: D.ticket * 140 },
            seed: D.seed,
            roi: { contacts: 300, conversion: 25, ticket: D.ticket, contactsLabel: 'Pessoas que veem seus produtos por mês (Instagram, WhatsApp, site)', conversionLabel: 'Desses, quantos compram com ficha completa e atendimento na hora', ticketLabel: 'Tíquete médio por venda', ticketMin: 20, ticketMax: 10000, ticketStep: 10, minutesPerContact: 8 },
            features: [
                'Vitrine digital com a sua marca, coleções e fichas completas de cada produto',
                'Galeria com fotos grandes e vídeos curtos de cada peça',
                'Novidades em vídeo, no formato que o cliente já conhece das redes sociais',
                'Preço visível, "a partir de" ou sob consulta: você escolhe por produto',
                '"Tenho interesse" e "Minha seleção" chegam prontos no seu WhatsApp',
                'Link direto de cada produto para compartilhar em conversa e nas redes',
                'Agenda de visitas e atendimento com hora marcada',
                'Painel com interesses, seleções, visitas e produtos mais procurados'
            ]
        }
    };
})();

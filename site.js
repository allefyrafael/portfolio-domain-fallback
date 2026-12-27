const translations = {
  pt: {
    navProjects: 'Projetos', navContact: 'Contato', eyebrow: 'Ciência de dados · IA · engenharia',
    heroLead: 'Dados que ajudam a', heroAccent: 'entender e decidir.',
    intro: 'Sou SRE Júnior na INSI, alocado no Sicoob, e estudante de Ciência da Computação. Desenvolvo soluções de inteligência artificial, engenharia de dados e automação para apoiar decisões.',
    explore: 'Explorar projetos', resume: 'Baixar currículo',
    notice: 'Esta é a versão de contingência do portfólio. Os projetos abaixo continuam acessíveis enquanto a hospedagem principal é restabelecida.',
    portraitRole: 'SRE Júnior · Ciência de Dados', workEyebrow: 'PORTFÓLIO SELECIONADO', workTitle: 'Projetos para explorar',
    workIntro: 'Aplicações publicadas e estudos com dados reais, modelos explicados e interações no navegador.',
    duelTitle: 'Duelo de Gestos', duelDescription: 'Jogo criado para apresentar visão computacional a estudantes do ensino médio. Dois jogadores disputam rodadas usando gestos reconhecidos com MediaPipe.',
    dropTitle: 'Evasão escolar no DF', dropDescription: 'Análise da PDAD 2024 em cinco regiões do DF. O painel compara territórios e explica uma regressão logística, incluindo intervalos de confiança e limites.',
    habitaDescription: 'Estimador de preços de imóveis treinado em 13 mil imóveis de Bangalore. A previsão roda no navegador; o projeto venceu o Hackathon InovaTI Series 3.',
    fashionDescription: 'Painel sobre 1.407 produtos de moda: preços, marcas, avaliações, cinco gráficos e um Random Forest que estima preços no navegador.',
    focaiDescription: 'Aplicativo de finanças pessoais com login Google, fluxo de caixa, metas, dívidas e gráficos. A hospedagem está em recuperação; os dados permanecem preservados.',
    tagGame: 'Jogo', tagRegression: 'Regressão', openProject: 'Abrir projeto ↗', maintenance: 'Temporariamente indisponível',
    contactEyebrow: 'VAMOS CONVERSAR', contactTitle: 'Uma boa pergunta começa uma boa análise.',
    contactIntro: 'Para projetos, oportunidades ou uma conversa sobre dados e IA, fale comigo pelos canais abaixo.',
    footer: 'Versão de contingência · Última atualização: 17/12/2026'
  },
  en: {
    navProjects: 'Projects', navContact: 'Contact', eyebrow: 'Data science · AI · engineering',
    heroLead: 'Data that helps us', heroAccent: 'understand and decide.',
    intro: 'I am a Junior SRE at INSI, assigned to Sicoob, and a Computer Science student. I build AI, data engineering and automation solutions that support decisions.',
    explore: 'Explore projects', resume: 'Download résumé',
    notice: 'This is the portfolio contingency page. The projects below remain available while the main hosting is restored.',
    portraitRole: 'Junior SRE · Data Science', workEyebrow: 'SELECTED WORK', workTitle: 'Projects to explore',
    workIntro: 'Published applications and studies with real data, explained models and browser interactions.',
    duelTitle: 'Gesture Duel', duelDescription: 'A game created to introduce computer vision to high school students. Two players compete in rounds using gestures recognized with MediaPipe.',
    dropTitle: "School dropout in Brazil's Federal District", dropDescription: 'An analysis of PDAD 2024 across five Federal District regions. The dashboard compares territories and explains logistic regression, including confidence intervals and limitations.',
    habitaDescription: 'A house price estimator trained on 13,000 Bangalore properties. Prediction runs in the browser; the project won first place at the InovaTI Series 3 Hackathon.',
    fashionDescription: 'A dashboard about 1,407 fashion products: prices, brands, ratings, five charts and a Random Forest that estimates prices in the browser.',
    focaiDescription: 'A personal finance app with Google sign-in, cash flow, goals, debts and charts. Hosting is being restored; the data is preserved.',
    tagGame: 'Game', tagRegression: 'Regression', openProject: 'Open project ↗', maintenance: 'Temporarily unavailable',
    contactEyebrow: "LET'S TALK", contactTitle: 'A good question starts a good analysis.',
    contactIntro: 'For projects, opportunities or a conversation about data and AI, reach me through the channels below.',
    footer: 'Contingency page · Last updated: 17 Dec 2026'
  },
  es: {
    navProjects: 'Proyectos', navContact: 'Contacto', eyebrow: 'Ciencia de datos · IA · ingeniería',
    heroLead: 'Datos que ayudan a', heroAccent: 'entender y decidir.',
    intro: 'Soy SRE júnior en INSI, asignado a Sicoob, y estudiante de Ciencias de la Computación. Desarrollo soluciones de IA, ingeniería de datos y automatización para apoyar decisiones.',
    explore: 'Explorar proyectos', resume: 'Descargar currículo',
    notice: 'Esta es la versión de contingencia del portafolio. Los proyectos de abajo siguen disponibles mientras se restablece el alojamiento principal.',
    portraitRole: 'SRE júnior · Ciencia de datos', workEyebrow: 'TRABAJO SELECCIONADO', workTitle: 'Proyectos para explorar',
    workIntro: 'Aplicaciones publicadas y estudios con datos reales, modelos explicados e interacciones en el navegador.',
    duelTitle: 'Duelo de Gestos', duelDescription: 'Juego creado para presentar visión por computadora a estudiantes de secundaria. Dos jugadores compiten en rondas con gestos reconocidos por MediaPipe.',
    dropTitle: 'Abandono escolar en el DF', dropDescription: 'Análisis de la PDAD 2024 en cinco regiones del Distrito Federal. El panel compara territorios y explica una regresión logística, con intervalos de confianza y límites.',
    habitaDescription: 'Estimador de precios de viviendas entrenado con 13 mil inmuebles de Bangalore. La predicción se ejecuta en el navegador; el proyecto ganó el Hackathon InovaTI Series 3.',
    fashionDescription: 'Panel sobre 1.407 productos de moda: precios, marcas, calificaciones, cinco gráficos y un Random Forest que estima precios en el navegador.',
    focaiDescription: 'Aplicación de finanzas personales con acceso Google, flujo de caja, metas, deudas y gráficos. Se está recuperando el alojamiento; los datos están preservados.',
    tagGame: 'Juego', tagRegression: 'Regresión', openProject: 'Abrir proyecto ↗', maintenance: 'Temporalmente no disponible',
    contactEyebrow: 'HABLEMOS', contactTitle: 'Una buena pregunta inicia un buen análisis.',
    contactIntro: 'Para proyectos, oportunidades o una conversación sobre datos e IA, contáctame por los canales de abajo.',
    footer: 'Versión de contingencia · Última actualización: 17/12/2026'
  }
};

function setLanguage(language) {
  const copy = translations[language] || translations.pt;
  document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es' }[language] || 'pt-BR';
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = copy[element.dataset.i18n] || translations.pt[element.dataset.i18n];
  }
  for (const button of document.querySelectorAll('[data-lang]')) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  }
  try { localStorage.setItem('portfolio-fallback-language', language); } catch {}
}

for (const button of document.querySelectorAll('[data-lang]')) {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
}
let preferred = 'pt';
try { preferred = localStorage.getItem('portfolio-fallback-language') || 'pt'; } catch {}
setLanguage(preferred in translations ? preferred : 'pt');

import Link from 'next/link';

export type SitePage = {
  href: string;
  section: string;
  title: string;
  description: string;
  intro: string;
  highlights: string[];
};

const pages: SitePage[] = [
  {
    href: '/comunidade/feed/', section: 'Comunidade', title: 'Feed da comunidade',
    description: 'Publicações, música, vídeo, educação e desporto comunitário.',
    intro: 'Um espaço para descobrir o que as pessoas estão a criar, aprender e partilhar em Angola e na diáspora.',
    highlights: ['Cultura e música angolana', 'Aprendizagem e literacia digital', 'Desporto e iniciativas locais']
  },
  {
    href: '/comunidade/membros/', section: 'Comunidade', title: 'Membros',
    description: 'Descubra pessoas por província, município ou diáspora.',
    intro: 'Encontre pessoas com interesses em comum e crie novas ligações, dentro e fora de Angola.',
    highlights: ['Pesquisa por província e município', 'Comunidade angolana na diáspora', 'Perfis orientados a interesses e colaboração']
  },
  {
    href: '/comunidade/grupos/', section: 'Comunidade', title: 'Grupos',
    description: 'Espaços temáticos e locais para conversar e colaborar.',
    intro: 'Grupos para aproximar vizinhos, profissionais, artistas, estudantes e pessoas movidas pelos mesmos temas.',
    highlights: ['Grupos locais por município', 'Comunidades por interesse', 'Conversas com regras claras de respeito']
  },
  {
    href: '/projectos-iniciativas/explorar/', section: 'Projectos e iniciativas', title: 'Explorar projectos',
    description: 'Uma vitrine de talentos, projectos culturais e literacia digital.',
    intro: 'Ideias ganham força quando são vistas. Explore iniciativas e talentos que contribuem para as comunidades.',
    highlights: ['Projectos culturais e criativos', 'Iniciativas de educação e tecnologia', 'Talentos à procura de visibilidade']
  },
  {
    href: '/projectos-iniciativas/submeter/', section: 'Projectos e iniciativas', title: 'Submeter uma ideia',
    description: 'Prepare uma proposta para divulgar um projecto ou iniciativa.',
    intro: 'Tem uma ideia para a sua comunidade? Este espaço foi pensado para apresentar projectos de forma clara e simples.',
    highlights: ['Explique o problema ou oportunidade', 'Descreva quem será beneficiado', 'Indique o apoio ou colaboração de que precisa']
  },
  {
    href: '/oportunidades/negocios-servicos/', section: 'Oportunidades', title: 'Negócios e serviços',
    description: 'Descubra lojas, profissionais e comércio local.',
    intro: 'Uma montra para negócios e serviços locais se darem a conhecer e para a comunidade comprar mais perto.',
    highlights: ['Pequenos negócios e lojas', 'Prestadores de serviços', 'Descoberta por localização e categoria']
  },
  {
    href: '/oportunidades/colaboracoes/', section: 'Oportunidades', title: 'Colaborações',
    description: 'Pedidos de parceria, patrocínio, trabalho freelance e colaboração.',
    intro: 'Ligue pessoas e organizações que procuram parceiros, competências ou apoio para fazer acontecer.',
    highlights: ['Parcerias e patrocínios', 'Projectos freelance e criativos', 'Chamadas para colaboração']
  },
  {
    href: '/oportunidades/eventos/', section: 'Oportunidades', title: 'Eventos',
    description: 'Agenda cultural, desportiva e empreendedora.',
    intro: 'Encontre encontros, eventos culturais, actividades desportivas e iniciativas empreendedoras.',
    highlights: ['Cultura, música e artes', 'Desporto e actividades comunitárias', 'Empreendedorismo e aprendizagem']
  },
  {
    href: '/recursos/novidades/', section: 'Recursos', title: 'Novidades',
    description: 'Acompanhe notícias e actualizações do projecto.',
    intro: 'Acompanhe os passos da plataforma e as novidades que ajudam a comunidade a participar.',
    highlights: ['Actualizações da plataforma', 'Novas iniciativas e funcionalidades', 'Histórias da comunidade']
  },
  {
    href: '/recursos/perguntas-frequentes/', section: 'Recursos', title: 'Perguntas frequentes',
    description: 'Respostas rápidas sobre a plataforma e a comunidade.',
    intro: 'Informação prática para começar, participar e compreender a visão da NgolaConnecter.',
    highlights: ['O que é a NgolaConnecter?', 'Quem pode participar?', 'Como sugerir uma parceria ou iniciativa?']
  },
  {
    href: '/recursos/regras-comunidade/', section: 'Recursos', title: 'Regras da comunidade',
    description: 'Princípios de ética, respeito mútuo e moderação.',
    intro: 'Uma comunidade saudável começa com responsabilidade, respeito e espaço para diferentes perspectivas.',
    highlights: ['Trate todas as pessoas com respeito', 'Partilhe informação verdadeira e relevante', 'Não publique conteúdo discriminatório, abusivo ou ilegal']
  },
  {
    href: '/institucional/quem-somos/', section: 'Institucional', title: 'Quem somos',
    description: 'Conheça a missão e a visão da NgolaConnecter.',
    intro: 'A NgolaConnecter nasce para aproximar pessoas e oportunidades, valorizar talentos e fortalecer ligações entre Angola e a diáspora.',
    highlights: ['Conectar pessoas e comunidades', 'Dar visibilidade a talentos e iniciativas', 'Promover colaboração com impacto local']
  },
  {
    href: '/institucional/parcerias/', section: 'Institucional', title: 'Parcerias',
    description: 'Um canal para empresas, instituições e organizações.',
    intro: 'Acreditamos que boas parcerias podem ampliar oportunidades e criar benefícios concretos para as comunidades.',
    highlights: ['Empresas e comércio local', 'Instituições de ensino e cultura', 'Organizações comunitárias e sociais']
  },
  {
    href: '/institucional/contacto/', section: 'Institucional', title: 'Contacto',
    description: 'Entre em contacto com a equipa NgolaConnecter.',
    intro: 'Quer partilhar uma sugestão, apresentar uma iniciativa ou conversar sobre uma parceria? Este é o ponto de partida.',
    highlights: ['Sugestões para a plataforma', 'Divulgação de iniciativas', 'Propostas de parceria']
  }
];

const navGroups = [
  { label: 'Comunidade', href: '/comunidade/feed/' },
  { label: 'Projectos', href: '/projectos-iniciativas/explorar/' },
  { label: 'Oportunidades', href: '/oportunidades/eventos/' },
  { label: 'Recursos', href: '/recursos/novidades/' },
  { label: 'Sobre', href: '/institucional/quem-somos/' }
];

export function getPage(href: string) {
  return pages.find((page) => page.href === href);
}

export function getStaticPages() {
  return pages.map((page) => ({
    slug: page.href.split('/').filter(Boolean)
  }));
}

function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="NgolaConnecter, início">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>ngola<span className="brand-accent">connecter</span></span>
        </Link>
        <nav className="main-nav" aria-label="Navegação principal">
          {navGroups.map((item) => <Link key={item.label} href={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="header-cta" href="/projectos-iniciativas/explorar/">Fazer parte <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark" aria-hidden="true">N</span>
            <span>ngola<span className="brand-accent">connecter</span></span>
          </Link>
          <p>Uma comunidade, muitas possibilidades.<br />Angola e a diáspora mais próximas.</p>
        </div>
        <div className="footer-links">
          <Link href="/comunidade/feed/">Comunidade</Link>
          <Link href="/projectos-iniciativas/explorar/">Projectos</Link>
          <Link href="/oportunidades/eventos/">Oportunidades</Link>
          <Link href="/recursos/regras-comunidade/">Regras da comunidade</Link>
          <Link href="/institucional/contacto/">Contacto</Link>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} NgolaConnecter</span><span>Feita para aproximar comunidades.</span></div>
    </footer>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="community-site"><Header />{children}<Footer /></div>;
}

function PageCard({ page }: { page: SitePage }) {
  return (
    <Link className="feature-card" href={page.href}>
      <span className="card-kicker">{page.section}</span>
      <span className="card-title">{page.title}</span>
      <span className="card-description">{page.description}</span>
      <span className="card-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}

export function HomePage() {
  const featured = [pages[0], pages[3], pages[5], pages[7]];
  return (
    <Shell>
      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> ANGOLA CONECTADA AO MUNDO</div>
              <h1>As nossas ligações<br />criam <span>possibilidades.</span></h1>
              <p className="hero-lede">Uma comunidade para aproximar pessoas, valorizar talentos e transformar ideias em oportunidades — em Angola e na diáspora.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/comunidade/feed/">Explorar a comunidade <span aria-hidden="true">↗</span></Link>
                <Link className="button button-quiet" href="/institucional/quem-somos/">Conhecer o projecto</Link>
              </div>
              <div className="hero-note"><span className="note-line" /> Um espaço construído para crescer com a comunidade.</div>
            </div>
            <div className="hero-art" aria-label="Ilustração abstracta de ligações entre comunidades">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="orbit-node node-top">AO</div><div className="orbit-node node-right">✳</div><div className="orbit-node node-bottom">✦</div>
              <div className="hero-sun"><span>NG</span></div>
              <div className="art-caption"><span className="caption-pulse" /> COMUNIDADE EM MOVIMENTO</div>
              <div className="art-coordinate">08°50&apos; S<br />13°14&apos; E</div>
            </div>
          </div>
          <div className="hero-bottomline"><span>DA COMUNIDADE, PARA A COMUNIDADE</span><span>LUANDA · ANGOLA · DIÁSPORA</span></div>
        </section>

        <section className="intro-section section-wrap">
          <div className="section-label">01 / A IDEIA</div>
          <div className="intro-content">
            <h2>Um lugar para nos<br /><span>encontrarmos.</span></h2>
            <div><p>Talento existe em todo o lado. O que falta, muitas vezes, é a ligação certa. A NgolaConnecter aproxima pessoas, projectos e oportunidades para que boas ideias encontrem espaço para crescer.</p><Link className="text-link" href="/institucional/quem-somos/">Saiba mais sobre nós <span aria-hidden="true">→</span></Link></div>
          </div>
          <div className="value-strip"><div><span className="value-number">01</span><strong>Conectar</strong><span>Pessoas e comunidades</span></div><div><span className="value-number">02</span><strong>Valorizar</strong><span>Talentos e iniciativas</span></div><div><span className="value-number">03</span><strong>Criar</strong><span>Oportunidades em conjunto</span></div></div>
        </section>

        <section className="discover-section">
          <div className="section-wrap">
            <div className="section-heading"><div><div className="section-label">02 / DESCUBRA</div><h2>Há muitas formas<br />de <span>participar.</span></h2></div><p>Explore a comunidade, descubra projectos e encontre novas formas de colaborar.</p></div>
            <div className="feature-grid">{featured.map((page) => <PageCard key={page.href} page={page} />)}</div>
            <div className="all-links"><span>EXPLORE MAIS</span><div>{pages.slice(1).map((page) => <Link key={page.href} href={page.href}>{page.title}<span aria-hidden="true">↗</span></Link>)}</div></div>
          </div>
        </section>

        <section className="invite-section section-wrap">
          <div className="invite-mark" aria-hidden="true">N<span>+</span></div>
          <div><div className="section-label">03 / O PRÓXIMO PASSO</div><h2>O próximo capítulo<br />também é <span>seu.</span></h2><p>Uma ideia, uma iniciativa, uma conversa. Comece por onde está.</p></div>
          <Link className="button button-dark" href="/projectos-iniciativas/submeter/">Partilhar uma ideia <span aria-hidden="true">↗</span></Link>
        </section>
      </main>
    </Shell>
  );
}

export function SectionPage({ page }: { page: SitePage }) {
  return (
    <Shell>
      <main className="inner-page">
        <div className="inner-hero">
          <div className="inner-hero-content">
            <div className="breadcrumb"><Link href="/">Início</Link><span>/</span><span>{page.section}</span></div>
            <div className="eyebrow"><span className="eyebrow-dot" /> {page.section.toLocaleUpperCase('pt-AO')}</div>
            <h1>{page.title}<span className="title-period">.</span></h1>
            <p>{page.intro}</p>
          </div>
          <div className="inner-hero-aside"><span className="aside-number">N<span>°</span></span><span>IDEIAS QUE<br />APROXIMAM</span></div>
        </div>
        <section className="inner-content section-wrap">
          <div className="section-label">UM ESPAÇO PARA CRESCER</div>
          <div className="inner-content-grid">
            <div><h2>Conexões que<br /><span>fazem acontecer.</span></h2><p className="inner-description">{page.description} Estamos a construir este espaço com a comunidade, para que cada ligação possa gerar novas possibilidades.</p></div>
            <div className="highlight-list">{page.highlights.map((item, index) => <div className="highlight-row" key={item}><span>0{index + 1}</span><p>{item}</p><span aria-hidden="true">↗</span></div>)}</div>
          </div>
        </section>
        {page.href === '/projectos-iniciativas/submeter/' && <section className="notice section-wrap"><span className="notice-icon" aria-hidden="true">✳</span><div><strong>O formulário de submissão está a ser preparado.</strong><p>Estamos a estruturar um processo simples e seguro para receber e rever propostas. Por enquanto, explore as iniciativas e acompanhe as novidades.</p><Link className="text-link" href="/projectos-iniciativas/explorar/">Explorar projectos <span aria-hidden="true">→</span></Link></div></section>}
        <section className="related-section section-wrap"><div className="section-heading"><div><div className="section-label">CONTINUE A EXPLORAR</div><h2>Mais para<br /><span>descobrir.</span></h2></div><Link className="text-link" href="/">Voltar ao início <span aria-hidden="true">→</span></Link></div><div className="feature-grid">{pages.filter((item) => item.href !== page.href).slice(0, 3).map((item) => <PageCard key={item.href} page={item} />)}</div></section>
      </main>
    </Shell>
  );
}

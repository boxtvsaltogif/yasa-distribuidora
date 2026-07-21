"use client";

import { useEffect, useMemo, useState } from "react";

type Category = "Todos" | "TRIBAL" | "Bélit" | "Ikebana" | "OffCô";

type Product = {
  title: string;
  image: string;
  category: Exclude<Category, "Todos">;
  description: string;
  badge?: string;
};

const whatsapp = "5511974177163";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function assetPath(path: string) {
  return `${basePath}${path}`;
}

const products: Product[] = [
  {
    title: "Body Masculino Premium",
    image: "/media/catalogo-body-sprays.jpg",
    category: "TRIBAL",
    description: "Fragrâncias lendárias: Invictus, 212 VIP, Whisky e Gold.",
    badge: "Novidade",
  },
  {
    title: "Mini Body Spray TRIBAL",
    image: "/media/mini-body-spray.jpg",
    category: "TRIBAL",
    description: "Kit com três fragrâncias em tamanho compacto.",
    badge: "Novidade",
  },
  {
    title: "TRIBAL & For Men",
    image: "/media/tribal-linha-for-men.jpg",
    category: "TRIBAL",
    description: "Body Spray, modelador, Balm para Tattoo, óleo para barba e Shaving Gel.",
    badge: "Lançamento",
  },
  {
    title: "Balm para Tattoo",
    image: "/media/balm-tattoo.jpg",
    category: "TRIBAL",
    description: "Realça e intensifica as cores. Hidratação instantânea com Pantenol e Vitamina E.",
  },
  {
    title: "Linha Lendário TRIBAL",
    image: "/media/linha-lendario.jpg",
    category: "TRIBAL",
    description: "Body Spray, Pomada e Balm com fórmula vegana e perfume suave.",
  },
  {
    title: "Modeladores TRIBAL",
    image: "/media/modeladores-tribal.jpg",
    category: "TRIBAL",
    description: "Gel Cola, Cera e Pomada Modeladora para diferentes estilos e fixações.",
  },
  {
    title: "Kit Whisky",
    image: "/media/kit-whisky.jpg",
    category: "TRIBAL",
    description: "Shampoo 3 em 1 e modelador capilar em um kit masculino completo.",
  },
  {
    title: "Gel Fixador e Modelador",
    image: "/media/catalogo-gel-cola.jpg",
    category: "TRIBAL",
    description: "Modeladores de alto desempenho, longa duração e sem álcool.",
  },
  {
    title: "Body Splash Bélit",
    image: "/media/catalogo-body-splash.jpg",
    category: "Bélit",
    description: "Allaya, Royal, Kiss Vanilla e Rose Girl com fragrâncias premium.",
    badge: "Promoção",
  },
  {
    title: "Sabonete Feminino",
    image: "/media/sabonete-intimo.jpg",
    category: "Bélit",
    description: "Sabonete íntimo feminino desenvolvido para higiene, cuidado e conforto diário.",
  },
  {
    title: "Kit Orquídea Premium",
    image: "/media/kit-orquidea.jpg",
    category: "Bélit",
    description: "Sabonete líquido para mãos e banho com espuma cremosa e ação hidratante.",
  },
  {
    title: "Sabonete Líquido Orquídea",
    image: "/media/sabonete-orquidea.jpg",
    category: "Ikebana",
    description: "Espuma cremosa, pH neutro e fórmula suave para limpeza e hidratação.",
  },
  {
    title: "Linha Erva Doce",
    image: "/media/linha-erva-doce.jpg",
    category: "Ikebana",
    description: "Linha completa para cuidados diários, com opções econômicas para o varejo.",
  },
  {
    title: "Sabonete Erva Doce",
    image: "/media/sabonete-erva-doce.jpg",
    category: "Ikebana",
    description: "Sabonete líquido com cuidado, higiene e praticidade para o dia a dia.",
  },
  {
    title: "Óleos Nobres",
    image: "/media/catalogo-oleos-nobres.jpg",
    category: "Ikebana",
    description: "Shampoo e condicionador para uso diário e cuidado pós-química.",
  },
  {
    title: "Manteiga da Amazônia",
    image: "/media/catalogo-manteiga-amazonia.jpg",
    category: "Ikebana",
    description: "Linha com Tucumã, Karité e Cupuaçu para cabelos cacheados.",
  },
  {
    title: "Aromatizadores de Ambiente",
    image: "/media/catalogo-aromatizadores.jpg",
    category: "Ikebana",
    description: "Opções práticas para perfumar ambientes com fragrâncias marcantes.",
    badge: "Novidade",
  },
  {
    title: "Refis de Sabonete Líquido",
    image: "/media/catalogo-refis-sabonete.jpg",
    category: "Ikebana",
    description: "Embalagens econômicas com menos plástico e fragrâncias variadas.",
  },
  {
    title: "OffCô Ikebana",
    image: "/media/offco-publicitario.jpg",
    category: "OffCô",
    description: "Deixe em Off o mau cheiro do nº 2. Bloqueador de odores eficaz.",
  },
  {
    title: "OffCô Capim Limão",
    image: "/media/offco-capim.jpg",
    category: "OffCô",
    description: "Odorizador e bloqueador de odores sanitários em embalagem prática.",
    badge: "Lançamento",
  },
  {
    title: "OffCô Floral",
    image: "/media/offco-floral.jpg",
    category: "OffCô",
    description: "Bloqueador de odores com fragrância floral e formato ideal para exposição.",
    badge: "Lançamento",
  },
];

const categories: Category[] = ["Todos", "TRIBAL", "Bélit", "Ikebana", "OffCô"];

function interestLink(product: string) {
  const message = `Olá! Vi o produto ${product} no site da YASA Distribuidora e gostaria de mais informações.`;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function SiteClient() {
  const [category, setCategory] = useState<Category>("Todos");
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(
    () => products.filter((product) => category === "Todos" || product.category === category),
    [category],
  );

  const visible = expanded ? filtered : filtered.slice(0, 8);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [category, expanded]);

  const chooseCategory = (nextCategory: Category) => {
    setCategory(nextCategory);
    setExpanded(false);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="YASA Distribuidora - início">
          <img src={assetPath("/media/logo-yasa-oficial.jpg")} alt="YASA Representação e Distribuição no Varejo" width="685" height="251" decoding="async" />
        </a>
        <button
          className="menu-button"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navegação principal">
          <a href="#home" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#produtos" onClick={() => setMenuOpen(false)}>Produtos</a>
          <a href="#linhas" onClick={() => setMenuOpen(false)}>Linhas</a>
          <a href="#contatos" onClick={() => setMenuOpen(false)}>Contatos</a>
          <a className="nav-cta" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <img src={assetPath("/media/banner-yasa.webp")} alt="YASA Distribuidora - Perfumaria e Produtos Premium" width="2048" height="877" fetchPriority="high" />
      </section>

      <section className="hero-intro" aria-label="Apresentação da YASA Distribuidora">
        <div className="hero-intro-content">
          <p><strong>Atendimento comercial direto</strong> para Salto, Itu, Indaiatuba e cidades vizinhas.</p>
          <div className="hero-actions">
            <a className="button primary" href="#produtos">Ver produtos</a>
            <a className="button secondary" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">Falar com a YASA <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Diferenciais da YASA">
        <div><strong>29+ anos</strong><span>de experiência comercial</span></div>
        <div><strong>Atendimento regional</strong><span>ágil, direto e próximo</span></div>
        <div><strong>Portfólio selecionado</strong><span>para aumentar o giro e a satisfação dos clientes</span></div>
      </section>

      <section className="section about reveal">
        <div className="section-heading compact">
          <p className="eyebrow">Sobre a YASA</p>
          <h2>Qualidade e assertividade comercial no varejo</h2>
        </div>
        <div className="about-copy">
          <p>A <strong>YASA Distribuidora</strong> atua com foco na representação e distribuição ágil para o varejo de Salto, Itu, Indaiatuba e cidades vizinhas. Nosso compromisso é entregar Perfumaria e Produtos Premium com total responsabilidade e parceria.</p>
          <p>Sob a liderança do diretor comercial Ricardo de Amorim, que possui <strong>mais de 29 anos de experiência</strong> no mercado corporativo e passagens por empresas de destaque, como Nestlé, PepsiCo e Catupiry, oferecemos ao varejo um atendimento estratégico, direto e focado em resultados reais.</p>
        </div>
      </section>

      <section className="section products-section" id="produtos">
        <div className="section-heading reveal">
          <p className="eyebrow">Portfólio de revenda</p>
          <h2>Encontre rapidamente a linha ideal</h2>
          <p>Trabalhamos com catálogos focados no giro rápido e na satisfação do consumidor final. Conheça as linhas completas disponíveis para abastecer o seu negócio:</p>
        </div>

        <div className="filters" role="group" aria-label="Filtrar produtos por linha">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "filter active" : "filter"}
              aria-pressed={category === item}
              onClick={() => chooseCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {visible.map((product) => (
            <article className="product-card reveal" key={product.title}>
              <div className="product-media">
                {product.badge && <span className="badge">{product.badge}</span>}
                <img src={assetPath(product.image)} alt={product.title} loading="lazy" decoding="async" />
              </div>
              <div className="product-content">
                <span className="product-category">{product.category}</span>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <a href={interestLink(product.title)} target="_blank" rel="noreferrer">
                  Consultar produto <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {filtered.length > 8 && (
          <button className="show-more" onClick={() => setExpanded((current) => !current)}>
            {expanded ? "Mostrar menos" : `Ver mais ${filtered.length - 8} produtos`}
          </button>
        )}
      </section>

      <section className="section lines-section" id="linhas">
        <div className="video-panel reveal">
          <video controls playsInline preload="metadata" aria-label="Produtos YASA em ação">
            <source src={assetPath("/media/video-offco.mp4")} type="video/mp4" />
            Seu navegador não suporta vídeo HTML5.
          </video>
          <div>
            <p className="eyebrow">Veja em ação</p>
            <h2>Conheça nossos produtos em ação</h2>
            <p>Uma apresentação rápida para conhecer aplicações, embalagens e oportunidades para o seu ponto de venda.</p>
            <a className="text-link" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">Quero receber o catálogo completo ↗</a>
          </div>
        </div>

        <div className="line-grid">
          <article className="line-card reveal">
            <span>01</span><h3>TRIBAL & For Men</h3>
            <ul><li>Body Sprays (Fragrâncias Premium Lendário e Whisky)</li><li>Modeladores Capilares (Gel Cola, Cera, Carbon Cola)</li><li>Shampoo 3 em 1 e Leave-in</li><li>Cuidado para Barba e Tattoo (Balm, Óleo Ozonizado)</li></ul>
          </article>
          <article className="line-card reveal">
            <span>02</span><h3>Bélit Premium</h3>
            <ul><li>Sabonetes Líquidos (Erva Doce, Orquídea, Frutas da Amazônia)</li><li>Sabonete Íntimo Feminino Fresh</li><li>Body Splash (Allaya, Royal, Kiss Vanilla, Rose Girl)</li><li>Balm Hidratante para Mãos e Unhas</li></ul>
          </article>
          <article className="line-card reveal">
            <span>03</span><h3>Ikebana Cosméticos</h3>
            <ul><li>Shampoos e Condicionadores (Óleos Essenciais e Nobres)</li><li>Linha Manteiga da Amazônia para cabelos cacheados</li><li>Sabonetes Líquidos Neutros</li><li>Aromatizadores de Ambiente</li></ul>
          </article>
          <article className="line-card reveal">
            <span>04</span><h3>Linha OffCô</h3>
            <ul><li>Bloqueadores de Odores Sanitários</li><li>Opções nas fragrâncias capim-limão e floral</li><li>Embalagens práticas em display para exposição no caixa</li></ul>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contatos">
        <div className="contact-copy reveal">
          <p className="eyebrow">Atendimento comercial</p>
          <h2>Fale conosco</h2>
          <p>Estamos prontos para atender o seu negócio com agilidade e construir uma grande parceria.</p>
        </div>
        <div className="contact-actions reveal">
          <a className="button primary" href="https://yasadistrib-zsnoedcu.manus.space/catalogo-lupell.pdf" target="_blank" rel="noreferrer">Solicitar catálogo ↗</a>
          <a className="button whatsapp" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">Chamar no WhatsApp ↗</a>
          <a className="button ghost" href="mailto:contato@yasadistribuidora.com.br">Enviar e-mail</a>
          <a className="button ghost" href="https://www.instagram.com/distribuidora_yasa/" target="_blank" rel="noreferrer">Instagram ↗</a>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#home" aria-label="YASA Distribuidora - início"><img src={assetPath("/media/logo-yasa-oficial.jpg")} alt="YASA Representação e Distribuição no Varejo" width="685" height="251" loading="lazy" decoding="async" /></a>
        <p>© 2026 YASA Distribuidora. Todos os direitos reservados.</p>
        <a href="#home" aria-label="Voltar ao topo">Voltar ao topo ↑</a>
      </footer>

    </main>
  );
}

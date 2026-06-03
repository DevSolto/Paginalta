import Image from "next/image";
import AstronautDepth from "@/components/AstronautDepth";
import ScrollFx from "@/components/ScrollFx";

export default function Home() {
  return (
    <>
      {/* ===== NAV ===== */}
      <nav className="nav" id="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="logo">
            paginal<span className="alta">ta</span>
            <span className="dot" />
          </a>
          <div className="nav-links">
            <a href="#problema">O problema</a>
            <a href="#como">Como funciona</a>
            <a href="#projetos">Projetos</a>
            <a href="#pacote">Pacote</a>
            <a href="#depoimentos">Depoimentos</a>
          </div>
          <div className="nav-cta">
            <a href="#cta" className="btn btn-navy">
              Quero minha página
            </a>
            <button className="menu-btn" aria-label="Menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <header className="hero" id="top">
        <div className="hero-bg-blob blob-1" data-parallax="0.12" />
        <div className="hero-bg-blob blob-2" data-parallax="-0.08" />

        {/* far depth astronaut on the stage (right) side — never covers the
            left-column copy on desktop, sits in the stage block on mobile. */}
        <AstronautDepth
          src="correndo_flutuando"
          depth="far"
          size={130}
          mobile={80}
          style={{ top: "110px", right: "4%" }}
        />

        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow reveal">Copy estratégico + Dev front-end</span>
            <h1 className="reveal" data-d="1">
              Sua oferta é boa.
              <br />A <span className="hl">página</span> é que não tá vendendo.
            </h1>
            <p className="hero-sub reveal" data-d="2">
              A Paginalta une quem escreve e quem programa no mesmo pacote. A gente clareia a sua
              mensagem e constrói a página que transforma visita em venda.
            </p>
            <div className="hero-btns reveal" data-d="3">
              <a href="#projetos" className="btn btn-ghost">
                Ver projetos
              </a>
              <a href="#cta" className="btn btn-green">
                Quero minha página <span className="arrow">→</span>
              </a>
            </div>
            <div className="hero-cred reveal" data-d="3">
              <div className="cred-item">
                <span className="cred-num">+38%</span>
                <span className="cred-label">conversão média</span>
              </div>
              <div className="cred-divider" />
              <div className="cred-item">
                <span className="cred-num">21</span>
                <span className="cred-label">páginas lançadas</span>
              </div>
              <div className="cred-divider" />
              <div className="cred-item">
                <span className="cred-num">14 dias</span>
                <span className="cred-label">do briefing ao ar</span>
              </div>
            </div>
          </div>

          <div className="astro-stage" id="astroStage">
            <div className="orbit orbit-3">
              <span className="planet" />
            </div>
            <div className="orbit orbit-1">
              <span className="planet" />
            </div>
            <div className="orbit orbit-2">
              <span className="planet" />
            </div>

            <div className="badge badge-copy">
              <span className="ic">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              </span>
              Copy estratégico
            </div>
            <div className="badge badge-dev">
              <span className="ic">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m8 8-4 4 4 4" />
                  <path d="m16 8 4 4-4 4" />
                </svg>
              </span>
              Dev front-end
            </div>

            <div className="astro-float" id="astro">
              <Image
                src="/astronautas/espalmado-diagonal_flutuando.png"
                alt="Astronauta da Paginalta flutuando em gravidade zero"
                width={2043}
                height={2231}
                priority
                sizes="(max-width:900px) 250px, 372px"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </header>

      {/* ===== PROBLEMA ===== */}
      <section className="sec" id="problema">
        <AstronautDepth
          src="relaxado-reclinado_flutuando"
          depth="far"
          size={162}
          mobile={96}
          style={{ top: "6px", right: "1%" }}
        />
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">O problema</span>
            <h2>
              Você não tem um problema de tráfego.
              <br />
              Tem um problema de página.
            </h2>
            <p>Quase toda página que não converte cai em um destes três buracos. Reconhece algum?</p>
          </div>
          <div className="cards-3">
            <article className="pcard reveal" data-d="1">
              <div className="x-ic">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 3v18h18" />
                  <path d="m7 14 4-4 3 3 5-6" />
                </svg>
              </div>
              <span className="pnum">01</span>
              <h3>Design sem copy</h3>
              <p>
                Bonita, premiada, cheia de animação — e muda sobre o que o cliente ganha. Estética
                não paga boleto.
              </p>
            </article>
            <article className="pcard reveal" data-d="2">
              <div className="x-ic">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 7V4h16v3" />
                  <path d="M9 20h6M12 4v16" />
                </svg>
              </div>
              <span className="pnum">02</span>
              <h3>Copy sem dev</h3>
              <p>
                Texto matador travado num builder lento, que quebra no celular e demora pra
                carregar. A venda morre no clique.
              </p>
            </article>
            <article className="pcard reveal" data-d="3">
              <div className="x-ic">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
                </svg>
              </div>
              <span className="pnum">03</span>
              <h3>Performance ignorada</h3>
              <p>
                Cada segundo de carregamento derruba conversão. Página pesada é dinheiro de anúncio
                jogado fora.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== COMO FUNCIONA ===== */}
      <section className="sec" id="como" style={{ paddingBottom: "60px" }}>
        <div className="how">
          <AstronautDepth
            src="bracos-abertos_flutuando"
            depth="mid"
            size={210}
            mobile={70}
            onDark
            style={{ top: "20px", right: "2%" }}
          />
          <div className="how-inner wrap" style={{ maxWidth: "none" }}>
            <div className="sec-head reveal">
              <span className="eyebrow on-dark">Como funciona</span>
              <h2>
                Um processo. Dois talentos.
                <br />
                Zero retrabalho.
              </h2>
              <p>Copy e desenvolvimento andam juntos do primeiro dia. Sem telefone-sem-fio entre agências.</p>
            </div>
            <div className="steps">
              <div className="step reveal" data-d="0">
                <div className="snum">01</div>
                <h3>Briefing</h3>
                <p>Mergulhamos na sua oferta, público e objeção. Em uma call definimos a promessa central.</p>
                <div className="dot-track">
                  <span className="d" />
                  <span className="ln" />
                </div>
              </div>
              <div className="step reveal" data-d="1">
                <div className="snum">02</div>
                <h3>Copy</h3>
                <p>Estruturamos a narrativa de venda: headline, prova, objeções e CTA com método.</p>
                <div className="dot-track">
                  <span className="d" />
                  <span className="ln" />
                </div>
              </div>
              <div className="step reveal" data-d="2">
                <div className="snum">03</div>
                <h3>Dev</h3>
                <p>Codamos em front-end puro: leve, responsivo e rápido. Nota verde no PageSpeed.</p>
                <div className="dot-track">
                  <span className="d" />
                  <span className="ln" />
                </div>
              </div>
              <div className="step reveal" data-d="3">
                <div className="snum">04</div>
                <h3>Entrega</h3>
                <p>Página no ar, pixels instalados e um guia pra você medir e otimizar.</p>
                <div className="dot-track">
                  <span className="d" />
                  <span className="ln" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROJETOS ===== */}
      <section className="sec" id="projetos">
        <AstronautDepth
          src="em-x_flutuando"
          depth="far"
          size={148}
          mobile={92}
          style={{ top: "8px", right: "2%" }}
        />
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Projetos</span>
            <h2>Páginas que já estão clareando vendas por aí.</h2>
          </div>
          <div className="projects">
            <article className="case case-1 reveal" data-d="1">
              <div>
                <div className="thumb stripe" />
                <span className="tag">Infoproduto</span>
                <h3>Método Finanças Livres</h3>
              </div>
              <div>
                <div className="metric-row">
                  <div className="metric">
                    <div className="mv">3,1%→7,8%</div>
                    <div className="ml">taxa de checkout</div>
                  </div>
                </div>
                <a href="#" className="case-link">
                  Ver case <span>→</span>
                </a>
              </div>
            </article>
            <article className="case case-2 reveal" data-d="2">
              <div>
                <div className="thumb stripe" />
                <span className="tag">Clínica estética</span>
                <h3>Claré Clinic</h3>
              </div>
              <div>
                <div className="metric-row">
                  <div className="metric">
                    <div className="mv">2,4x</div>
                    <div className="ml">agendamentos / mês</div>
                  </div>
                </div>
                <a href="#" className="case-link">
                  Ver case <span>→</span>
                </a>
              </div>
            </article>
            <article className="case case-3 reveal" data-d="3">
              <div>
                <div className="thumb stripe" />
                <span className="tag">Produto digital</span>
                <h3>
                  Protocolo <span className="acc">IA</span>
                </h3>
              </div>
              <div>
                <div className="metric-row">
                  <div className="metric">
                    <div className="mv" style={{ color: "var(--neon)" }}>
                      0,9s
                    </div>
                    <div className="ml">tempo de carregamento</div>
                  </div>
                </div>
                <a href="#" className="case-link" style={{ color: "var(--neon)" }}>
                  Ver case <span>→</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== PACOTE ===== */}
      <section className="sec" id="pacote">
        <AstronautDepth
          src="joinha_no-flutuando"
          depth="mid"
          size={184}
          mobile={86}
          mobilePos={{ top: "-16px", right: "0" }}
          style={{ top: "-8px", right: "0" }}
        />
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">O pacote</span>
            <h2>
              Tudo que sua página precisa.
              <br />
              Num preço só.
            </h2>
            <p>Sem orçamento de copy aqui e de dev ali. Uma entrega fechada, do texto ao deploy.</p>
          </div>
          <div className="pack">
            <ul className="deliverables reveal">
              {[
                ["Pesquisa & estratégia de mensagem", "Análise de oferta, público e concorrência antes de escrever uma linha."],
                ["Copy completo da página", "Headline, blocos de prova, quebra de objeções e CTAs com método de conversão."],
                ["Design sob medida", "Layout exclusivo, alinhado à sua marca — não é template."],
                ["Desenvolvimento front-end", "HTML/CSS/JS puro, responsivo e otimizado para velocidade."],
                ["Animações & micro-interações", "Movimento com propósito, que guia o olho até o botão."],
                ["Deploy + pixels + guia de medição", "Página no ar, rastreamento configurado e instruções pra otimizar."],
              ].map(([dt, dd]) => (
                <li key={dt}>
                  <span className="ck">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  <span className="dt">
                    {dt}
                    <span className="dd">{dd}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="price-card reveal" data-d="1">
              <span className="pc-label">Página de vendas completa</span>
              <div className="pc-price">
                R$ 1.500<small> – 3.500</small>
              </div>
              <p className="pc-note">
                Valor conforme escopo e número de seções. Orçamento fechado, sem surpresa.
              </p>
              <ul className="pc-list">
                {[
                  "Copy + design + dev no mesmo time",
                  "Entrega em até 14 dias",
                  "Duas rodadas de ajuste inclusas",
                ].map((t) => (
                  <li key={t}>
                    <span className="gck">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 13 4 4L19 7" />
                      </svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <a href="#cta" className="btn btn-green">
                Quero minha página <span className="arrow">→</span>
              </a>
              <p className="pc-foot">Sem fidelidade. Você sai dono de tudo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DEPOIMENTOS ===== */}
      <section className="sec" id="depoimentos">
        <AstronautDepth
          src="paz_no-flutuando"
          depth="far"
          size={134}
          mobile={92}
          style={{ bottom: "-14px", left: "1%" }}
        />
        <div className="wrap">
          <div className="sec-head center reveal">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Depoimentos
            </span>
            <h2>Quem trocou de página, trocou de patamar.</h2>
          </div>
          <div className="testimonials">
            <article className="tcard reveal" data-d="1">
              <div className="stars">★★★★★</div>
              <p>
                &quot;A página anterior era linda e não vendia nada. A Paginalta reescreveu tudo e em
                duas semanas o checkout dobrou. Faz diferença ter copy e dev no mesmo time.&quot;
              </p>
              <div className="tperson">
                <span className="avatar" style={{ background: "var(--green)" }}>
                  MR
                </span>
                <div>
                  <div className="tn">Marina Rocha</div>
                  <div className="tr">Método Finanças Livres</div>
                </div>
              </div>
            </article>
            <article className="tcard reveal" data-d="2">
              <div className="stars">★★★★★</div>
              <p>
                &quot;Profissional e rápido. Entenderam o tom da clínica, escreveram com sensibilidade
                e entregaram uma página que carrega num piscar. Os agendamentos não pararam mais.&quot;
              </p>
              <div className="tperson">
                <span className="avatar" style={{ background: "#b87a6b" }}>
                  CD
                </span>
                <div>
                  <div className="tn">Dra. Camila Dias</div>
                  <div className="tr">Claré Clinic</div>
                </div>
              </div>
            </article>
            <article className="tcard reveal" data-d="3">
              <div className="stars">★★★★★</div>
              <p>
                &quot;Eu já tinha o texto, mas ninguém deixava rápido de verdade. Eles refizeram em
                front puro: 0,9s de carregamento e uma identidade que parece de produto grande.&quot;
              </p>
              <div className="tperson">
                <span className="avatar" style={{ background: "var(--navy)" }}>
                  TF
                </span>
                <div>
                  <div className="tn">Thiago Ferraz</div>
                  <div className="tr">Protocolo IA</div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="sec" id="cta" style={{ paddingBottom: "40px" }}>
        <div className="ctaf">
          <AstronautDepth
            src="dois-joinhas_no-flutuando"
            depth="near"
            size={212}
            mobile={90}
            onDark
            style={{ bottom: "0", right: "4%" }}
          />
          <div className="inner reveal">
            <span className="eyebrow on-dark" style={{ justifyContent: "center" }}>
              Bora clarear?
            </span>
            <h2 style={{ marginTop: "18px" }}>
              Sua próxima página pode ser a que finalmente vende.
            </h2>
            <p>
              Conta pra gente sobre a sua oferta. Em uma call rápida a gente mostra exatamente o que
              mudaria — sem compromisso.
            </p>
            <a href="#" className="btn btn-light btn-lg">
              Quero minha página <span className="arrow">→</span>
            </a>
            <p className="mini">Resposta em até 1 dia útil · Vagas limitadas por mês</p>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer>
        <div className="wrap">
          <div className="foot-inner">
            <div className="foot-brand">
              <a href="#top" className="logo">
                paginal<span className="alta">ta</span>
                <span className="dot" />
              </a>
              <p className="tagline">
                A gente clareia as suas vendas. Copy estratégico e desenvolvimento front-end no mesmo
                pacote.
              </p>
            </div>
            <div className="foot-cols">
              <div className="foot-col">
                <h4>Navegar</h4>
                <a href="#problema">O problema</a>
                <a href="#como">Como funciona</a>
                <a href="#projetos">Projetos</a>
                <a href="#pacote">Pacote</a>
              </div>
              <div className="foot-col">
                <h4>Contato</h4>
                <a href="#">oi@paginalta.com.br</a>
                <a href="#">Instagram</a>
                <a href="#">LinkedIn</a>
                <a href="#cta">Começar projeto</a>
              </div>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 Paginalta. Todos os direitos reservados.</span>
            <span>Feito com copy + código.</span>
          </div>
        </div>
      </footer>

      <ScrollFx />
    </>
  );
}

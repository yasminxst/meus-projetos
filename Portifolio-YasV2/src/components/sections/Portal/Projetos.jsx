const especialidades = [
  {
    numero: "01",
    titulo: "Desenvolvimento Front-end",
    descricao:
      "Transformo ideias e layouts em interfaces modernas, rápidas e responsivas, com foco em código limpo, semântica e fluidez em qualquer dispositivo.",
    itens: [
      "Interfaces interativas e componentizadas com React",
      "Layouts 100% responsivos para desktop, tablet e mobile",
      "Boas práticas de performance, semântica e organização de código",
    ],
    icone: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    numero: "02",
    titulo: "UI/UX & Web Design",
    descricao:
      "Crio experiências visuais coerentes e intuitivas, combinando tipografia, paleta harmônica e arquitetura de informação para fortalecer marcas e instituições.",
    itens: [
      "Direção visual refinada com foco em clareza e hierarquia",
      "Navegação intuitiva pensada na jornada de quem acessa",
      "Portais institucionais, landing pages e portfólios sob medida",
    ],
    icone: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
  },
];

const tecnologias = [
  "React",
  "JavaScript",
  "HTML5 & CSS3",
  "Bootstrap",
  "Design Responsivo & UI/UX",
  "Git & GitHub",
];

const ProjetosSection = () => {
  return (
    <section id="Projetos" className="atuacao-section" aria-labelledby="atuacao-titulo">
      <div className="atuacao-container">
        <header className="section-editorial-header">
          <span className="section-kicker">Especialidades</span>
          <h2 id="atuacao-titulo" className="section-editorial-title">
            Front-end &amp; Design
          </h2>
          <span className="section-editorial-divider" aria-hidden="true" />
          <p className="section-editorial-subtitle">
            Do conceito visual ao código responsivo, desenvolvo experiências digitais
            pensadas para unir estética, clareza e funcionalidade.
          </p>
        </header>

        <div className="atuacao-grid">
          {especialidades.map((item) => (
            <article key={item.numero} className="atuacao-card">
              <div className="atuacao-card-top">
                <span className="atuacao-icon">{item.icone}</span>
                <span className="atuacao-index">{item.numero}</span>
              </div>
              <h3 className="atuacao-card-title">{item.titulo}</h3>
              <p className="atuacao-card-desc">{item.descricao}</p>
              <ul className="atuacao-list">
                {item.itens.map((detalhe) => (
                  <li key={detalhe}>{detalhe}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="atuacao-stack" aria-label="Tecnologias e competências">
          <span className="atuacao-stack-label">Tecnologias &amp; Competências</span>
          <div className="atuacao-stack-pills">
            {tecnologias.map((tech) => (
              <span key={tech} className="atuacao-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjetosSection;



const SobreSection = () => {
  return (
    <section id="Sobre" className="sobre-section" aria-labelledby="sobre-titulo">
      <div className="sobre-container">
        {/* Coluna da Imagem com moldura dupla inclinada */}
        <div className="sobre-media">
          <div className="sobre-photo-wrapper">
            <span className="sobre-frame-layer sobre-frame-gold" aria-hidden="true" />
            <span className="sobre-frame-layer sobre-frame-rose" aria-hidden="true" />
            <div className="sobre-photo-card">
              <img
                src="/capa-portifolio.jpeg"
                alt="Retrato de Yasmin Teixeira"
                className="sobre-photo"
              />
            </div>
          </div>
        </div>

        {/* Coluna de Texto */}
        <div className="sobre-content">
          <p className="sobre-greeting">Olá, meu nome é</p>
          <h2 id="sobre-titulo" className="sobre-name">
            Yasmin Teixeira
          </h2>
          <span className="sobre-divider" aria-hidden="true" />
          <p className="sobre-bio">
            Desenvolvo interfaces digitais que unem estética refinada, clareza e
            funcionalidade. Como Desenvolvedora Front-end e Designer, transformo
            ideias em sites, portais institucionais e portfólios responsivos —
            pensados para representar a identidade de marcas e instituições
            desde o primeiro acesso.
          </p>

          <div className="sobre-actions">
            <a
              href="https://wa.me/5531997234448?text=Ol%C3%A1%2C%20me%20fale%20mais%20sobre%20o%20seu%20trabalho"
              target="_blank"
              rel="noreferrer"
              className="sobre-btn sobre-btn-primary"
            >
              Entre em contato
            </a>
            <a href="#Projetos" className="sobre-btn sobre-btn-secondary">
              Saber Mais
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SobreSection;
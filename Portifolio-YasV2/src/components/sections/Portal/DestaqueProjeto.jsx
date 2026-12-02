// Para exibir o print real do Portal Sebastiana, salve a imagem em /public
// (ex: /portal-sebastiana.png) e substitua null pelo caminho abaixo.
const PORTAL_SEBASTIANA_PREVIEW = null;

const destaquesProjeto = [
  "Portal Institucional",
  "UI/UX & Web Design",
  "Front-end Responsivo",
];

const WHATSAPP_DESTAQUE_URL =
  "https://wa.me/5531997234448?text=Ol%C3%A1%21%20Vi%20o%20Portal%20Sebastiana%20no%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.";

const DestaqueProjeto = () => {
  return (
    <section id="Destaque" className="destaque-section" aria-labelledby="destaque-titulo">
      <div className="destaque-container">
        <div className="destaque-showcase">
          {/* Coluna Visual: Mockup Editorial de Navegador */}
          <div className="destaque-media">
            <div className="browser-mockup">
              <div className="browser-mockup-bar" aria-hidden="true">
                <div className="browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="browser-address">portal-sebastiana • EEPSAS</div>
              </div>

              <div className="browser-mockup-screen">
                {PORTAL_SEBASTIANA_PREVIEW ? (
                  <img
                    src={PORTAL_SEBASTIANA_PREVIEW}
                    alt="Prévia da interface do Portal Sebastiana — EEPSAS"
                    className="browser-mockup-img"
                  />
                ) : (
                  <div className="browser-placeholder">
                    <div className="browser-placeholder-nav" aria-hidden="true">
                      <span className="ph-brand">EEPSAS</span>
                      <div className="ph-links">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>

                    <div className="browser-placeholder-hero">
                      <span className="ph-tag">Portal Institucional</span>
                      <p className="ph-title">Portal Sebastiana</p>
                      <p className="ph-subtitle">
                        Escola Estadual Professora Sebastiana de Almeida e Silva
                      </p>
                    </div>

                    <div className="browser-placeholder-cards" aria-hidden="true">
                      <div className="ph-mini-card">
                        <span className="ph-line ph-line-short" />
                        <span className="ph-line" />
                      </div>
                      <div className="ph-mini-card">
                        <span className="ph-line ph-line-short" />
                        <span className="ph-line" />
                      </div>
                      <div className="ph-mini-card">
                        <span className="ph-line ph-line-short" />
                        <span className="ph-line" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Coluna de Conteúdo: Narrativa do Case */}
          <div className="destaque-content">
            <span className="destaque-badge">Projeto em Destaque</span>
            <h2 id="destaque-titulo" className="destaque-title">
              Portal Sebastiana
            </h2>
            <p className="destaque-institution">
              Escola Estadual Professora Sebastiana de Almeida e Silva (EEPSAS)
            </p>
            <span className="destaque-divider" aria-hidden="true" />

            <p className="destaque-text">
              O Portal Sebastiana é um portal institucional desenvolvido para a
              Escola Estadual Professora Sebastiana de Almeida e Silva (EEPSAS),
              com o objetivo de modernizar sua presença digital, centralizar
              informações e facilitar a comunicação e o acesso da comunidade
              escolar aos conteúdos da instituição.
            </p>
            <p className="destaque-text">
              O projeto reúne tecnologia, design e funcionalidade para construir
              uma experiência digital que represente a identidade da escola.
            </p>

            <div className="destaque-tags">
              {destaquesProjeto.map((tag) => (
                <span key={tag} className="destaque-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="destaque-actions">
              <a
                href={WHATSAPP_DESTAQUE_URL}
                target="_blank"
                rel="noreferrer"
                className="sobre-btn sobre-btn-primary"
              >
                Quero um projeto para minha marca/instituição
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestaqueProjeto;

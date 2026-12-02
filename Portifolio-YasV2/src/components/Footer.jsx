
import { Link } from "react-router";

const Footer = () => {
  return (
    <>

      <footer className="bg-dark text-white-50 py-5">
        <div className="container">
          <div className="row g-4 mb-4">
            <div className="col-lg-4">
              <Link className="footer-logo-link navbar-brand fw-bold text-white d-flex align-items-center gap-2 mb-3" to="/">
                <img className="footer-logo" src="/logov2.png" alt="Logo Yasmin Teixeira" />
              </Link>
              <p className="small mb-3">
                Yasmin Teixeira
              </p>
              
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="text-white fw-bold mb-3">Lumina</h6>
              <ul className="list-unstyled small d-flex flex-column gap-2">
                <li><p>Organização</p></li>
                <li><p>Agenda</p></li>
                <li><p>Prontuários</p></li>
                
              </ul>
            </div>
            <div className="col-6 col-lg-2">
              <h6 className="text-white fw-bold mb-3">Atuação</h6>
              <ul className="list-unstyled small d-flex flex-column gap-2">
                <li><a className="text-decoration-none" href="/#Projetos">Front-end &amp; Design</a></li>
                <li><a className="text-decoration-none" href="/#Destaque">Portal Sebastiana</a></li>
                <li><a className="text-decoration-none" href="/#Sobre">Sobre mim</a></li>
              </ul>
            </div>
            <div className="col-lg-4">
              <h6 className="text-white fw-bold mb-3">Entre em contato</h6>
              <p className="small mb-3">Mande uma mensagem pelo WhatsApp e tenha mais informações</p>
              <div className="input-group mb-3">
                <input  className="form-control rounded-start-pill" placeholder="Olá, me fale mais sobre seu trabalho?" aria-label="Seu e-mail" />
                <a className="tex-white p-3 border rounded-1" href="https://wa.me/5531997234448?text=Ol%C3%A1%2C%20me%20fale%20mais%20sobre%20o%20seu%20trabalho">Enviar</a>
              </div>
            </div>
          </div>
          <hr className="border-secondary opacity-25" />
          <div className="row align-items-center small">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy; 2026 Yasmin Teixeira - Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
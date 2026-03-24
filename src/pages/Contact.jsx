import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <section>
      <h1>Contact</h1>
      <p>
        Entre em contato para saber mais sobre o projeto e a configuracao de
        rotas no React.
      </p>
      <div className="page-links">
        <Link to="/">Voltar para Home</Link>
        <Link to="/about">Ir para About</Link>
      </div>
    </section>
  );
}

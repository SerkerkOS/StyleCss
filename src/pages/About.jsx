import { Link } from "react-router-dom";

export default function About() {
  return (
    <section>
      <h1>About</h1>
      <p>
        Esta pagina explica o objetivo do projeto: aprender rotas, layouts e
        lazy loading com React Router.
      </p>
      <div className="page-links">
        <Link to="/">Voltar para Home</Link>
        <Link to="/contact">Ir para Contact</Link>
      </div>
    </section>
  );
}

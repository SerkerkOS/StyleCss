import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section>
      <h1>404 - Pagina nao encontrada</h1>
      <p>A rota que voce tentou acessar nao existe.</p>
      <div className="page-links">
        <Link to="/">Voltar para Home</Link>
      </div>
    </section>
  );
}

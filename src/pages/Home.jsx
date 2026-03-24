import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1>Home</h1>
      <p>
        Bem-vindo ao site de demonstracao do React Router. Use os links para
        navegar entre as paginas.
      </p>
      <div className="page-links">
        <Link to="/about">Ir para About</Link>
        <Link to="/contact">Ir para Contact</Link>
        <Link to="/login">Ir para Login</Link>
        <Link to="/user/1">Ver User 1</Link>
      </div>
    </section>
  );
}

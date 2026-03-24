import { Link, useParams } from "react-router-dom";

export default function UserProfile() {
  const { id } = useParams();

  return (
    <section>
      <h1>Perfil do Usuario</h1>
      <p>Voce esta visualizando o perfil do usuario com id: {id}</p>
      <div className="page-links">
        <Link to="/">Voltar para Home</Link>
        <Link to="/user/99">Ver User 99</Link>
      </div>
    </section>
  );
}

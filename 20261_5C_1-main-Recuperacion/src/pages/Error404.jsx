import { Link } from "react-router-dom";
import Card from "../components/Card";

function Error404() {
  return (
    <Card title="Pagina no encontrada">
      <p className="empty-msg">La ruta no existe o no se encuentra disponible.</p>
      <Link className="btn btn--peru" to="/">
        Volver al inicio
      </Link>
    </Card>
  );
}

export default Error404;

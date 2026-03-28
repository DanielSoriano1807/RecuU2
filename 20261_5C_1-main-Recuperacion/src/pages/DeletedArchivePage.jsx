import Card from "../components/Card";
import ArchivedTaskRow from "../components/ArchivedTaskRow";

function DeletedArchivePage({ deletedTasks }) {
  const ordenadas = [...deletedTasks].sort(
    (a, b) => new Date(b.deletedAt) - new Date(a.deletedAt)
  );
  const vacia = ordenadas.length === 0;

  return (
    <Card title="Tareas eliminadas (solo lectura)">
      <p className="archive-page__note">
        Aqui se guarda un registro de lo que borraste. No se puede restaurar ni
        modificar desde esta pantalla.
      </p>
      {vacia ? (
        <p className="empty-msg">Todavia no hay tareas eliminadas.</p>
      ) : (
        <ul className="archive-list">
          {ordenadas.map((t) => (
            <li key={`${t.id}-${t.deletedAt}`} className="archive-list__item">
              <ArchivedTaskRow task={t} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export default DeletedArchivePage;

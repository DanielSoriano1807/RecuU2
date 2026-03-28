import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import { ValidationError } from "../errors/ValidationError";
import { validateTaskTitle } from "../utils/validateTask";

function AddTaskPage({ onAddTask }) {
  const navigate = useNavigate();
  const [texto, setTexto] = useState("");
  const [errorInput, setErrorInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setErrorInput("");

    try {
      const titulo = validateTaskTitle(texto);
      onAddTask(titulo);
      setTexto("");
      navigate("/");
    } catch (err) {
      if (err instanceof ValidationError) {
        setErrorInput(err.message);
      } else {
        setErrorInput("Ocurrio un error inesperado. Intenta de nuevo.");
        console.error(err);
      }
    }
  }

  return (
    <Card title="Agregar tarea">
      <form className="add-form" onSubmit={handleSubmit} noValidate>
        <Input
          id="titulo-tarea"
          label="Descripcion de la tarea"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ej: Estudiar React 30 minutos"
          error={errorInput}
        />
        <div className="add-form__actions">
          <Button type="submit" variant="primary">
            Agregar
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate("/")}>
            Volver
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default AddTaskPage;

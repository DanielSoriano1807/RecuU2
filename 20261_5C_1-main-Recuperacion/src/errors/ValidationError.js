/**
 * Error personalizado para validacion de formularios (tareas)
 */
export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

import { ValidationError } from "../errors/ValidationError";

/** Letras Unicoed, numeros y espacios entre palabras */
const SOLO_PERMITIDOS = /^[\p{L}\p{N}\s]+$/u;

/**
 * Valida el texto de una tarea trim, no vacio, alfanumerico con letra obligatoria
 * @param {string} raw
 * @returns {string} texto recortado listo para guardar
 * @throws {ValidationError}
 */
export function validateTaskTitle(raw) {
  const trimmed = String(raw).trim();

  if (trimmed.length === 0) {
    throw new ValidationError(
      "La tarea no puede estar vacia ni ser solo espacios."
    );
  }

  if (!SOLO_PERMITIDOS.test(trimmed)) {
    throw new ValidationError(
      "Solo se permiten letras, numeros y espacios."
    );
  }

  if (!/\p{L}/u.test(trimmed)) {
    throw new ValidationError(
      "La tarea debe contener al menos una letra."
    );
  }

  return trimmed;
}

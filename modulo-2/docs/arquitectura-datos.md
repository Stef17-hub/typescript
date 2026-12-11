# Documentación de Arquitectura de Datos (Módulo 2)

## 1. Visión General del Dominio

El sistema modela la gestión académica universitaria mediante un enfoque orientado a contratos estrictos y prevención de estados inválidos en tiempo de compilación. La arquitectura separa las definiciones de dominio (`src/domain/types/universidad.ts`) de la capa de acceso a datos (`src/services/api-client.ts`).

---

## 2. Decisiones de Diseño de Tipos

### A. Uso de `interface` vs. `type`

* **Entidades de negocio (`Estudiante`, `Asignatura`) con `interface`:**
  Se optó por `interface` para modelar las entidades principales del dominio porque representan contratos estructurales de objetos con identidad propia. Además, permiten extensión futura mediante herencia y soportan modificadores de acceso como `readonly id: string`, garantizando que los identificadores primarios no puedan ser mutados tras su creación.
* **Unión Discriminada (`EstadoMatricula`) con `type`:**
  Se empleó un `type alias` para construir la unión `MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada`. Una `interface` no puede representar una disyunción lógica (`OR`) entre estructuras heterogéneas; por tanto, `type` es indispensable para modelar estados excluyentes.

### B. Prevención de Estados Imposibles (Uniones Discriminadas)

En lugar de diseñar una única interfaz con múltiples campos opcionales (`asignaturas?: Asignatura[]`, `motivo?: string`, `notaMedia?: number`), se definieron tres interfaces independientes vinculadas por una propiedad literal discriminante (`tipo: "ACTIVA" | "SUSPENDIDA" | "FINALIZADA"`):

* **`MatriculaActiva`:** Exige únicamente la lista de `asignaturas`.
* **`MatriculaSuspendida`:** Exige únicamente el `motivo` de suspensión.
* **`MatriculaFinalizada`:** Exige únicamente la `notaMedia` final.

Gracias a este patrón, dentro de la función `generarReporte(estado: EstadoMatricula)`, el compilador realiza estrechamiento de tipos (*Type Narrowing*) en cada rama del `switch`, haciendo imposible acceder a propiedades que no pertenecen al estado evaluado.

---

## 3. Abstracción de Red mediante Programación Genérica (`<T>`)

La capa de servicios (`ApiClient`) implementa la interfaz genérica `RespuestaAPI<T>` y el método `obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>>`:

* **Reutilización sin pérdida de tipado:** El envoltorio de red (`codigoEstado`, `exito`, `errores`) se define una sola vez, mientras que el tipo de `datos: T` se parametriza en cada llamada (`obtenerRecurso<Estudiante[]>` o `obtenerRecurso<Asignatura[]>`).
* **Eliminación de `any`:** A diferencia de una API no tipada, el consumidor recibe autocompletado completo y validación estática sobre los elementos de `respuesta.datos` tras comprobar `respuesta.exito`.
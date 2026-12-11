import {
  Asignatura,
  EstadoMatricula,
  Estudiante,
  generarReporte,
} from "./domain/types/universidad.js";
import { ApiClient } from "./services/api-client.js";

async function ejecutarPruebasModulo2(): Promise<void> {
  const cliente = new ApiClient();

  console.log("=== 1. Prueba de Servicio Genérico (RespuestaAPI<T>) ===");
  const respEstudiantes = await cliente.obtenerRecurso<Estudiante[]>("/estudiantes");

  if (respEstudiantes.exito) {
    console.log(`Estudiantes cargados (HTTP ${respEstudiantes.codigoEstado}):`);
    respEstudiantes.datos.forEach((est) => {
      console.log(` - [${est.id}] ${est.nombreCompleto} (${est.email})`);
    });
  }

  const respAsignaturas = await cliente.obtenerRecurso<Asignatura[]>("/asignaturas");
  const respError = await cliente.obtenerRecurso<Estudiante[]>("/inexistente");
  console.log(`Prueba error controlado (HTTP ${respError.codigoEstado}):`, respError.errores);

  console.log("\n=== 2. Prueba de Unión Discriminada (EstadoMatricula) ===");
  const estados: EstadoMatricula[] = [
    {
      tipo: "ACTIVA",
      asignaturas: respAsignaturas.exito ? respAsignaturas.datos : [],
    },
    {
      tipo: "SUSPENDIDA",
      motivo: "Traslado de expediente temporal",
    },
    {
      tipo: "FINALIZADA",
      notaMedia: 8.75,
    },
  ];

  estados.forEach((estado) => {
    console.log(generarReporte(estado));
  });
}

ejecutarPruebasModulo2();
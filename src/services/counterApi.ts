/**
 * Capa Servicios / API: comunicación HTTP (simulada) y mapeo DTO → dominio.
 * No conoce el Store ni componentes React.
 */

/** Respuesta tal como podría llegar de un endpoint REST. */
export interface CounterIncrementResponseDto {
  server_total: number;
  request_id: string;
}

function mapIncrementDtoToDomain(dto: CounterIncrementResponseDto): number {
  return dto.server_total;
}

/**
 * Simula GET/POST a backend: latencia de red + cuerpo JSON mapeable a dominio.
 * @param currentClientCount valor actual en cliente (se envía como contexto al servidor simulado)
 */
export async function fetchServerIncrement(
  currentClientCount: number
): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, 450));

  const dto: CounterIncrementResponseDto = {
    server_total: currentClientCount + 1,
    request_id: `mock-${Date.now()}`,
  };

  return mapIncrementDtoToDomain(dto);
}

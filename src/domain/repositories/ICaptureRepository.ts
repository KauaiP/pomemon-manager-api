import { Capture, NewCaptureData } from '@domain/entities/Capture';

export interface ICaptureRepository {
  /**
   * Salva a captura no time ativo SOMENTE se o treinador ainda tiver vaga.
   * A checagem e o insert acontecem de forma atômica (sem corrida entre requisições).
   * Retorna null quando o time já está cheio.
   */
  addToTeamIfNotFull(
    trainerId: string,
    data: NewCaptureData,
    maxTeamSize: number,
  ): Promise<Capture | null>;

  findActiveByTrainer(trainerId: string): Promise<Capture[]>;
}

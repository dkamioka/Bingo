export type PrizeType =
  | 'full-card'
  | 'horizontal-line'
  | 'vertical-line'
  | 'diagonal-line'
  | 'four-corners'
  | 'four-middle';

export interface Prize {
  type: PrizeType;
  name: string;
  description?: string;
}

export interface Game {
  id: string;
  password?: string;
  createdAt: string;
  drawnNumbers: number[];
  prizes: Prize[];
  hostToken: string; // Token para identificar o host
}

export interface CreateGameRequest {
  password?: string;
  prizes?: Prize[];
}

export interface CreateGameResponse {
  gameId: string;
  hostToken: string;
  shareUrl: string;
}

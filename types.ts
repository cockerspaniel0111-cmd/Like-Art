
export interface ImageState {
  original: string | null;
  result: string | null;
  isLoading: boolean;
  error: string | null;
}

export enum AppStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

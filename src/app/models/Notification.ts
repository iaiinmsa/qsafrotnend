export interface Notification {
  id: number;
  user: string;
  module: string;
  entityId: number;
  requestNumber: number | null;
  state: string;
  message: string;
  pathDestine: string | null;
  date: string;
  reading: boolean;
}
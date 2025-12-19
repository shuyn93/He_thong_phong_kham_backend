export interface IResponse<T> {
  statusCode: number;
  message: string;
  data?: T;
  timestamp: Date;
}

export interface IPaginatedResponse<T> extends IResponse<T[]> {
  total: number;
  page: number;
  limit: number;
}

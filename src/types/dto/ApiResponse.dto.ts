export type SuccessResponse<T> = {
  message?: string;
  statusCode: number;
  reasonStatusCode?: string;
  metadata: T;
};
export type ErrorResponse = {
  message: string;
  status: string;
};

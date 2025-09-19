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

export type ApiResponse<T> = {
  code: number;
  message?: string;
  result?: T;
};

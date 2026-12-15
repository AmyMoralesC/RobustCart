/** Error carrying the HTTP status so the UI can tell 404 from 500 from a network failure. */
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

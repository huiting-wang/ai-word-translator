import type { NextFunction, Request, Response } from "express";

export function errorHandler(error: Error, _request: Request, response: Response, _next: NextFunction): void {
  response.status(500).json({
    error: error.message || "Internal server error"
  });
}

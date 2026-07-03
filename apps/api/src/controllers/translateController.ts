import type { Request, Response } from "express";

export function translateWordController(request: Request, response: Response): void {
  const { word } = request.body as { word?: string };

  if (!word || typeof word !== "string" || !word.trim()) {
    response.status(400).json({ error: "word is required" });
    return;
  }

  response.status(501).json({
    message: "Translation service not implemented yet",
    word
  });
}

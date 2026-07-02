import { loadDb } from "../helper/JsonDb.js";

export function findAllFeedback() {
  const db = loadDb();
  const feedback = db.feedback ?? [];

  return feedback.map((feedback) => ({
    ...feedback,
    id: String(feedback.id),
  }));
}

import { loadDb, saveDb } from "../helper/JsonDb.js";

function getFeedbacksFromDb() {
  const db = loadDb();
  return Array.isArray(db.feedback) ? db.feedback : [];
}

function serializeFeedback(item) {
  return {
    ...item,
    id: item.id === undefined || item.id === null ? null : Number(item.id),
    rating: Number(item.rating),
  };
}

export function findAll() {
  return getFeedbacksFromDb().map(serializeFeedback);
}

export function findByPk(id) {
  return getFeedbacksFromDb().find((item) => String(item.id) === String(id)) || null;
}

export function create(payload) {
  const db = loadDb();
  const feedback = Array.isArray(db.feedback) ? db.feedback : [];
  const nextId = feedback.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;

  const created = {
    id: nextId,
    rating: Number(payload.rating),
    text: payload.text,
    author: payload.author,
    location: payload.location,
    createdAt: new Date().toISOString(),
  };

  feedback.push(created);
  db.feedback = feedback;
  saveDb(db);

  return serializeFeedback(created);
}

export function update(id, payload) {
  const db = loadDb();
  const feedback = Array.isArray(db.feedback) ? db.feedback : [];
  const targetIndex = feedback.findIndex((item) => String(item.id) === String(id));

  if (targetIndex < 0) {
    return null;
  }

  const updated = {
    ...feedback[targetIndex],
    ...payload,
    rating: payload.rating !== undefined ? Number(payload.rating) : Number(feedback[targetIndex].rating),
  };

  feedback[targetIndex] = updated;
  db.feedback = feedback;
  saveDb(db);

  return serializeFeedback(updated);
}

export function destroy(id) {
  const db = loadDb();
  const feedback = Array.isArray(db.feedback) ? db.feedback : [];
  const filtered = feedback.filter((item) => String(item.id) !== String(id));

  if (filtered.length === feedback.length) {
    return false;
  }

  db.feedback = filtered;
  saveDb(db);
  return true;
}

export default { findAll, findByPk, create, update, destroy };

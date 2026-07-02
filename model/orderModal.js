import { loadDb, saveDb } from "../helper/JsonDb.js";

export function create(orderPayload) {
  const db = loadDb();

  if (!Array.isArray(db.order)) {
    db.order = [];
  }

  const nextId = db.order.reduce((maxId, order) => Math.max(maxId, Number(order.id) || 0), 0) + 1;

  const order = {
    id: hextId,
    ...orderPayload,
    createAlt: new Date().toDateString,
  };

  db.order.push(order);
  saveDb(db);

  return order;
}

import { loadDb, saveDb } from "../helper/JsonDb.js";

function getOrdersFromDb() {
  const db = loadDb();
  return Array.isArray(db.orders) ? db.orders : [];
}

function serializeOrder(item) {
  return {
    ...item,
    id: item.id === undefined || item.id === null ? null : Number(item.id),
    productId: item.productId === null || item.productId === undefined ? null : Number(item.productId),
  };
}

export function findAll() {
  return getOrdersFromDb().map(serializeOrder);
}

export function findByPk(id) {
  return getOrdersFromDb().find((item) => String(item.id) === String(id)) || null;
}

export function create(orderPayload) {
  const db = loadDb();
  const orders = Array.isArray(db.orders) ? db.orders : [];
  const nextId = orders.reduce((maxId, order) => Math.max(maxId, Number(order.id) || 0), 0) + 1;

  const order = {
    id: nextId,
    name: orderPayload.name,
    phone: orderPayload.phone,
    address: orderPayload.address,
    comment: orderPayload.comment ?? "",
    productId: orderPayload.productId ?? null,
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  db.orders = orders;
  saveDb(db);

  return serializeOrder(order);
}

export function update(id, payload) {
  const db = loadDb();
  const orders = Array.isArray(db.orders) ? db.orders : [];
  const targetIndex = orders.findIndex((item) => String(item.id) === String(id));

  if (targetIndex < 0) {
    return null;
  }

  const updated = {
    ...orders[targetIndex],
    ...payload,
    productId: payload.productId === undefined ? orders[targetIndex].productId : payload.productId,
  };

  orders[targetIndex] = updated;
  db.orders = orders;
  saveDb(db);

  return serializeOrder(updated);
}

export function destroy(id) {
  const db = loadDb();
  const orders = Array.isArray(db.orders) ? db.orders : [];
  const filtered = orders.filter((item) => String(item.id) !== String(id));

  if (filtered.length === orders.length) {
    return false;
  }

  db.orders = filtered;
  saveDb(db);
  return true;
}

export default { findAll, findByPk, create, update, destroy };

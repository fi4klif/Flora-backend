import { loadDb, saveDb } from "../helper/JsonDb.js";

function getBouquetsFromDb() {
  const db = loadDb();
  return Array.isArray(db.bouquets) ? db.bouquets : [];
}

function serializeBouquet(item) {
  return {
    ...item,
    id: item.id === undefined || item.id === null ? null : Number(item.id),
    price: Number(item.price),
    favorite: Boolean(item.favorite),
  };
}

export function findAll() {
  return getBouquetsFromDb().map(serializeBouquet);
}

export function findByPk(id) {
  return getBouquetsFromDb().find((item) => String(item.id) === String(id)) || null;
}

export function create(payload) {
  const db = loadDb();
  const bouquets = Array.isArray(db.bouquets) ? db.bouquets : [];
  const nextId = bouquets.reduce((maxId, bouquet) => Math.max(maxId, Number(bouquet.id) || 0), 0) + 1;

  const created = {
    id: nextId,
    title: payload.title,
    description: payload.description ?? "",
    price: Number(payload.price),
    img1x: payload.img1x ?? payload.photoURL ?? "/image/default-bouquet@1x.jpg",
    img2x: payload.img2x ?? payload.photoURL ?? "/image/default-bouquet@2x.webp",
    favorite: Boolean(payload.favorite ?? false),
    createdAt: new Date().toISOString(),
  };

  bouquets.push(created);
  db.bouquets = bouquets;
  saveDb(db);

  return serializeBouquet(created);
}

export function update(id, payload) {
  const db = loadDb();
  const bouquets = Array.isArray(db.bouquets) ? db.bouquets : [];
  const targetIndex = bouquets.findIndex((item) => String(item.id) === String(id));

  if (targetIndex < 0) {
    return null;
  }

  const updated = {
    ...bouquets[targetIndex],
    ...payload,
    price: payload.price !== undefined ? Number(payload.price) : Number(bouquets[targetIndex].price),
    favorite: payload.favorite !== undefined ? Boolean(payload.favorite) : Boolean(bouquets[targetIndex].favorite),
  };

  bouquets[targetIndex] = updated;
  db.bouquets = bouquets;
  saveDb(db);

  return serializeBouquet(updated);
}

export function destroy(id) {
  const db = loadDb();
  const bouquets = Array.isArray(db.bouquets) ? db.bouquets : [];
  const filtered = bouquets.filter((item) => String(item.id) !== String(id));

  if (filtered.length === bouquets.length) {
    return false;
  }

  db.bouquets = filtered;
  saveDb(db);
  return true;
}

export default { findAll, findByPk, create, update, destroy };

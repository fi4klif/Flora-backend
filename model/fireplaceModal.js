import { PRODUCT_CATEGORIES } from "../constants/categories.js";
import { loadDb } from "../helper/jsonDb.js";
import { buildPaginatedResponse } from "../helper/pagination.js";

export function findPaginated({ page, perPage, category }) {
  const db = loadDb();
  let products = db.products ?? [];

  if (category && PRODUCT_CATEGORIES.includes(category)) {
    products = products.filter((product) => product.category === category);
  }

  return buildPaginatedResponse(products, { page, perPage });
}

import { HttpError } from "../middleware/error.js";

const isValidId = (req, _res, next) => {
  const { id } = req.params;

  if (isNaN(Number(id))) {
    return next(new HttpError(400, `${id} не є валідним форматом ID (очікується число)`));
  }

  next();
};

export default isValidId;

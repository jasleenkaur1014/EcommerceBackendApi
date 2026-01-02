import jwt from "jsonwebtoken";
const jwtAuth = (req, res, next) => {
  // 1. Read the token.
  const token = req.headers.authorization;

  // 2. if no token, return error
  if (!token) {
    return res.status(401).send("Unauthorized");
  }

  // 3. check if token is valid.
  try {
    const payload = jwt.verify(token, "J7As1L49e41E0922N");
    console.log(payload);
    req.userID = payload.userID;
  } catch (err) {
    // 4. return error
    return res.status(401).send("Unauthorized");
  }

  // 5. call next
  next();
};

export default jwtAuth;

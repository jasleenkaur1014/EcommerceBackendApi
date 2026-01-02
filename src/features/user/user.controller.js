import UserModel from "./user.model.js";
import jwt from "jsonwebtoken";

export default class UserController {
  signUp(req, res) {
    const { name, email, password, type } = req.body;

    const user = UserModel.signUp(name, email, password, type);

    res.status(201).send(user);
  }

  signIn(req, res) {
    const result = UserModel.signIn(req.body.email, req.body.password);

    if (!result) {
      return res.status(400).send("Inavlid credentials!");
    } else {
      // return res.send("Login Successful!");
      // 1. Create token
      const token = jwt.sign(
        { userID: result.id, email: result.email },
        "J7As1L49e41E0922N",
        {
          expiresIn: "1h",
        }
      );

      // 2. Send token
      return res.status(200).send(token);
    }
  }
}

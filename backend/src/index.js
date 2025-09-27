import app  from "../src/app.js";
import dotenv from "dotenv";
import DBconnect from "./db/Database.js";

dotenv.config({
  path: './.env'
});

DBconnect()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running at Port : ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("MONGO DB connection failed !!!", err);
  });

export { app };

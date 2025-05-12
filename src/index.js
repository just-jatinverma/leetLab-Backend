import app from "./app.js";
import { constants } from "./config/constants.js";

const port = constants.port || 8080;

app.listen(port, () => {
  console.log(`app running ${port}`);
});

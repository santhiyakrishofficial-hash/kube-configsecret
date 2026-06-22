const express = require("express");
const app = express();

const message = process.env.APP_MESSAGE;
const password = process.env.DB_PASSWORD;

app.get("/", (req, res) => {
  res.json({
    message: message,
    password: password
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
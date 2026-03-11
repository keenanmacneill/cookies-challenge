const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
const port = 8000;

app.use(express.json());
app.use(cookieParser());

app.post("/login", (req, res) => {
  const { name } = req.body;

  if (!name) return res.status(400).send("Name is required");

  res.cookie("name", name, { httpOnly: true, secure: true });
  res.send(`Cookie set for ${name}`);
});

app.get("/hello", (req, res) => {
  console.log(req.cookies);
  const { name } = req.cookies;

  if (name) {
    res.send(`Welcome ${name}!`);
  } else {
    res.send("You are not logged in.");
  }
});

app.listen(port, () =>
  console.log(`Server listening on http://localhost:${port}`),
);

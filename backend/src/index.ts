import express from "worker-express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

export default app;

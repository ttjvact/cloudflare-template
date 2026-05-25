import express from "worker-express";

type Env = {
  IS_PRODUCTION?: string | boolean;
};

const app = express<Env>();

app.get("/", (req, res) => {
  res.send(req.env.IS_PRODUCTION);
});

export default app;

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.use(express.json());

app.use("/auth", require("./routes/auth.routes"));
app.use("/consent", require("./routes/consent.routes"));
app.use("/admin", require("./routes/admin.routes"));

module.exports = app;
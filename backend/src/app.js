const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const contactRoutes = require("./routes/contact.routes");

const app = express();

connectDB();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://my-portfolio-two-beige-17.vercel.app"
  ],
  credentials: true
}));
app.use(express.json());

app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Portfolio API is running " });
});

module.exports = app;

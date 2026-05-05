const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const app = express();
dotenv.config();
const userRoutes = require("./routes/user");
const accountRoutes = require("./routes/account");
const transactionRoutes = require("./routes/transaction");
const mongoose = require("mongoose");

app.use(cors());
app.use(express.json());

app.use("/api/", userRoutes);
app.use("/api/accounts/", accountRoutes);
app.use("/api/transaction/", transactionRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log("db connected succesfully");
      console.log("app listening on port", process.env.PORT);
    });
  })
  .catch((err) => console.error(err.message));

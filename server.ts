import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoute from "./routes/authRoute";
import sipRoute from "./routes/sipRoute";
import investorRoute from "./routes/investorRoute";
import fundRoute from "./routes/fundRoute";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("SIP-Tracker and Portfolio-Valuation-System");
});

app.use("/api/auth", authRoute);
app.use("/api/sips", sipRoute);
app.use("/api/investors", investorRoute);
app.use("/api/funds", fundRoute);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});

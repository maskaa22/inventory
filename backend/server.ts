import express from "express";
import cors from "cors";
import ordersRoutes from "./src/routes/orders-routes.js";
import productsRoutes from "./src/routes/products-routes.js";
import authRoutes from "./src/routes/auth-routes.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/orders", ordersRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
// file: app.js
import express from "express";
import { engine } from "express-handlebars";
import path from "path";
import { fileURLToPath } from "url";
import adminRouter from "./routes/admin.js";

// Cấu hình để lấy __dirname trong ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

// Import Router (LƯU Ý: Phải có đuôi .js ở cuối)
import route from "./routes/index.js";

app.use(express.urlencoded({ extended: true })); // Xử lý data từ form HTML
app.use(express.json()); // Xử lý data JSON

// Cấu hình file tĩnh (CSS, Ảnh)
app.use(express.static(path.join(__dirname, "public")));

// Cấu hình Handlebars
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
  })
);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));
app.use("/admin", adminRouter);

// Khởi chạy Route
route(app);

app.listen(port, () => {
  console.log(`Website đang chạy tại http://localhost:${port}`);
});

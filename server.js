const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

dotenv.config();

const app = express();

app.use(cors({
    origin: [
      "http://127.0.0.1:5500",
      "http://localhost:5500"
    ]
  }));

app.use(express.json());

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error("Chưa cài cấu hình trong .env");
}

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

app.post("/users", async (req, res) => {
    const name = req.body.name; // lấy tên request
    if (!name) {
      return res.status(400).json({ error: "Bạn chưa nhập tên" });
    }
  
    // gọi supabase để thêm dữ liệu vào user
    const { data, error } = await supabase.from("users").insert({ name }).select();
  
    if (error) {
      return res.status(500).json({ error: error.message });
    }
  
    // trả dữ liệu vừa thêm
    res.json(data[0]);
  });

  // gọi get /users
  app.get("/users", async (req, res) => {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("created_at", { ascending: false });
  
    if (error) {
      return res.status(500).json({ error: error.message });
    }
  
    // trả danh sách
    res.json(data);
  });

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => {
  console.log(`Server đã chạy`);
});

import express from "express"
import article from "../data/article.js"; 
const router = express.Router()


// GET form
router.get("/", (req, res) => {
  res.render("pages/form");
});

// POST form
router.post("/", (req, res) => {
  const { judul, content } = req.body;

  if (!judul || !content) {
    return res.status(400).json({
      success: false,
      message: "Judul dan content harus diisi",
    });
  }

  article.push({
    id: article.length + 1,
    judul,
    content,
  });

  res.status(201).json({
    success: true,
    message: "Artikel berhasil ditambahkan",
  });
});

export default router;
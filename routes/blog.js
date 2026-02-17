import express from "express";
import article from "../data/article.js";
const router = express.Router();


router.get('/:id', (req, res) => {
  let id = parseInt(req.params.id); 
  for (let i = 0; i < article.length; i++) {
    if (article[i].id === id) { 
      return res.render('pages/blog', {
        judul: article[i].judul,
        content: article[i].content
      });
    }
  }
  // kalau nggak ketemu id
  res.status(404).send('Blog tidak ditemukan');
});

export default router;
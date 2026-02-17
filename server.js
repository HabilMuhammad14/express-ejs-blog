import express from "express";
import cors from "cors"
import formRoutes from "./routes/form.js"
import article from "./data/article.js";
import blogRouters from "./routes/blog.js";
const app = express();
app.use(cors())

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public")); // supaya file CSS & gambar bisa diakses

// View engine
app.set("view engine", "ejs");



app.get('/', (req,res) =>{
    res.render('pages/home', {
      data : article
    })
})

app.use('/form', formRoutes)
app.use('/blog', blogRouters)




app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});

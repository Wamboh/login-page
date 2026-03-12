import express from "express";
import bodyParser from "body-parser";
import pg from "pg"

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "login",
  password: "@Karanja77",
  port: 5432,
});
db.connect();

const app = express();
const port= 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("home.ejs")
})
app.get("/login", (req, res) => {
    res.render("login.ejs")
})
app.get("/register", (req, res) => {
    res.render("register.ejs")
})

app.post("/register", async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    try{
        const checkResults = await db.query("SELECT * FROM details WHERE email = $1", [email,]);
        if(checkResults.rows.length > 0){
            res.send("email already registerd try login");
        }else{
            const results = await db.query("INSERT INTO details (email, password) VALUES ($1, $2)", [email, password]);
            res.render("home.ejs")
        }

    }catch(err) {
        console.log(err)
    }
})

app.post("/login", async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;

    try{
        const results = await db.query("SELECT * FROM details WHERE email = $1", [email,]);
        if(results.rows.length > 0){
            const user =results.rows[0];
            const storedPassword = user.password;
            if(password === storedPassword){
                res.render("home.ejs")
            }else{
                res.send("incorrect password")
            }

        }else{
            res.send("user not found")
        }
    }catch(err){
        console.log(err);
    }
})



app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});







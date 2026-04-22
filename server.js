
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use((req,res,next)=>{
  console.log(new Date().toISOString(), req.method, req.url, "cookie:", req.headers.cookie || "-");
  next();
});

app.get("/", (req,res)=>{
  if (req.query.cookie === "1") {
    res.cookie("JSESSIONID", "demo-session", {httpOnly:true, sameSite:"Lax"});
  }
  res.sendFile(path.join(__dirname,"public","index.html"));
});

app.get("/csrf.js", (req,res)=>{
  res.type("application/javascript").sendFile(path.join(__dirname,"public","csrf.js"));
});

app.post("/token", async (req,res)=>{
  const delay = parseInt(req.query.delay || "0",10);
  if (delay > 0) {
    await new Promise(r=>setTimeout(r, delay));
  }
  res.type("text/plain").send("OK");
});

app.listen(8080, ()=>{
  console.log("Listening on http://localhost:8080");
});

//dotenv 설정 (환경변수 사용을 위해 사용) npm install dotenv
require("dotenv").config();

const express = require("express");

//mongoose (MongoDB 연결을 위해 사용) npm install mongoose
const mongoose = require("mongoose");
const app = express();
const PORT = 3000;

const cors = require("cors"); //npm install cors

//cookie-parser (쿠키 파싱을 위해 사용) -> express는 cookie를 파싱하지 못함 (읽지못함)
const cookieParser = require("cookie-parser"); //npm install cookie-parser
app.use(cookieParser());

const userRouter = require("./routes/user");
const contactRouter = require("./routes/contact");

app.use(
  cors({
    origin: "http://localhost:5173", //프론트엔드 주소
    credentials: true, //쿠키 전달 허용
  })
);

app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser());

app.use("/api/auth", userRouter);
app.use("/api/contact", contactRouter);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

//MongoDB 연결
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB가 연결 되었습니다");
  })
  .catch((err) => {
    console.error("MongoDB 연결 오류:", err);
  });

app.listen(PORT, () => {
  console.log("Server is running");
});

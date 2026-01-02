const express = require("express"); //npm install express
const router = express.Router();
const User = require("../Mongodb/User");
const bcrypt = require("bcrypt"); //npm install bcrypt
const axios = require("axios"); //npm install axios
const jwt = require("jsonwebtoken"); //npm install jsonwebtoken

//회원가입 라우터
router.post("/signup", async (req, res) => {
  try {
    const { name, password } = req.body;
    const existingUser = await User.findOne({ name });
    if (existingUser) {
      return res.status(400).json({ message: "이미 가입된 사용자입니다." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      password: hashedPassword,
    });

    await user.save();
    res.status(201).json({ message: "회원가입이 완료되었습니다." });
  } catch (error) {
    res.status(500).json({ message: "서버 오류가 발생했습니다." });
    console.log(error);
  }
});

//로그인 라우터
router.post("/login", async (req, res) => {
  try {
    const { name, password } = req.body;

    //console.log("로그인 요청 body:", req.body); // 테스트

    const user = await User.findOne({ name }).select("+password");

    //console.log(user); -> 테스트 코드
    //console.log("DB에서 찾은 user:", user);

    if (!user) {
      return res.status(401).json({ message: "사용자를 찾을 수 없습니다." });
    }
    if (!user.isActive) {
      return res
        .status(401)
        .json({ message: "비활성화된 계정입니다. 관리자에게 문의하세요" });
    }
    if (user.isLoggedIn) {
      return res
        .status(401)
        .json({ message: "다른 기기에서 로그인 되어 있습니다." });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      user.failedLoginAttempts += 1;
      user.lastLoginAttempt = new Date();

      if (user.failedLoginAttempts >= 5) {
        user.isActive = false;
        await user.save();
        return res.status(401).json({
          message: "계정이 비활성화되었습니다. 관리자에게 문의하세요.",
        });
      }
      await user.save();
      return res.status(401).json({
        message: "비밀번호가 일치하지 않습니다.",
        remainingAttempts: 5 - user.failedLoginAttempts,
      });
    }

    user.failedLoginAttempts = 0;
    user.lastLoginAttempt = new Date();
    user.isLoggedIn = true;

    /*
    try {
      const response = await axios.get("https://api.ipify.org?format=json");
      const ipAddress = response.data.ip;
      user.idAddress = ipAddress;
    } catch (error) {
      console.log("IP 주소를 가져오는 중 오류 발생:", error);
    }
    */

    await user.save();

    const token = jwt.sign(
      { userId: user._id, name: user.name },
      process.env.JWT_SECRET,
      {
        expiresIn: "24h",
      }
    );

    console.log(token);

    res.cookie("token", token, {
      httpOnly: true,
      secure: "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
    });

    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;
    res.json({ user: userWithoutPassword });
  } catch (error) {
    console.log("서버 오류:", error.message);
    res.status(500).json({ message: "서버 오류가 발생했습니다." });
  }
});

//로그아웃 라우터
router.post("/logout", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: "이미 로그아웃된 상태입니다" });
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.userId);

      if (user) {
        user.isLoggedIn = false;
        await user.save();
      }
    } catch (error) {
      console.log("토큰 검증 중 오류 발생:", error.message);
    }

    res.clearCookie("token", {
      httpOnly: true,
      secure: "production",
      sameSite: "strict",
    });
    res.json({ message: "로그아웃 되었습니다." });
  } catch (error) {
    console.log("서버 오류:", error.message);
    res.status(500).json({ message: "서버 오류가 발생했습니다." });
  }
});

//사용자 삭제 라우터
router.delete("/delete/:userId", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.userId);
    if (!user) {
      return res.status(404).json({ message: "사용자를 찾을 수 없습니다." });
    }
    res.json({ message: "사용자가 삭제되었습니다." });
  } catch (error) {
    res.status(500).json({ message: "서버 오류가 발생했습니다." });
  }
});

//토큰 검증 라우터
router.post("/verify-token", (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res
      .status(400)
      .json({ isValid: false, message: "토큰이 없습니다." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return res.status(200).json({ isValid: true, user: decoded });
  } catch (error) {
    return res
      .status(401)
      .json({ isValid: false, message: "유효하지 않은 토큰입니다." });
  }
});

router.post("/verify", (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(400).json({ isValid: false, message: "토큰이 없습니다" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return res.status(200).json({ isValid: true, user: decoded });
  } catch (err) {
    return res
      .status(401)
      .json({ isValid: false, message: "유효하지 않은 토큰입니다" });
  }
});

module.exports = router;

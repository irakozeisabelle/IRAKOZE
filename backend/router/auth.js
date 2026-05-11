const router = require("express").Router();
const VALID_EMAIL = "irakozeisabelle7@gmail.com";
const VALID_PASSWORD = "isabelle";
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (email === VALID_EMAIL && password === VALID_PASSWORD) {
    req.session.user = { email, role: "admin" };
    res.json({ success: true, message: "Login successful" });
  } else {
    res.status(401).json({ success: false, error: "invalid credentials" });
  }
});
// logout
router.post("/logout", (req, res) => {
  res.json({ message: "Logout successful" });
});
// check auth status
router.get("/check-auth", (req, res) => {
  const isAuthenticated = checkAuth();
  res.json({ authenticated: isAuthenticated });
});
module.exports = router;

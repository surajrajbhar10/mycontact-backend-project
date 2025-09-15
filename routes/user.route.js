const express = require("express");
const { registerUser, loginUser, current } = require("../controllers/users.controller");
// const {validateToken} = require("../middleware/validateTokenHandler")
const router = express.Router()


router.post("/register", registerUser)

router.post("/login", loginUser)
router.get("/current", current)
module.exports = router
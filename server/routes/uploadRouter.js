const { Router } = require("express");
const router = Router();
const { authenticateToken } = require("../middleware/authenticate");

const {
  uploadGCS,
  updateQuestionImage,
} = require("../controllers/uploadController.js");

router
  .post("", authenticateToken, uploadGCS)
  .post("", authenticateToken, updateQuestionImage);

module.exports = router;

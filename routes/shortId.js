const express = require("express")
const { handleRedirectToOriginalURL } = require("../controllers/shortId")
const router = express.Router()

router
    .get("/:shortId", handleRedirectToOriginalURL)

module.exports = router

const URL = require('../models/url')

async function handleRedirectToOriginalURL(req, res) {
    const shortId = req.params.shortId

    // Find the URL and add a visit entry
    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now()
                }
            }
        }
    )

    // If not found, return 404
    if (!entry) {
        return res.status(404).json({ error: 'Short URL not found' })
    }

    // Redirect to the original URL
    res.redirect(entry.redirectURL)
}

module.exports = { handleRedirectToOriginalURL }
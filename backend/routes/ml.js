const express = require('express');
const router = express.Router();
const axios = require('axios');

// POST /api/ml/predict
router.post('/predict', async (req, res) => {
    try {
        // Expecting base64 image or image URL in req.body.image
        const { image } = req.body;
        if (!image) {
            return res.status(400).json({ error: 'No image provided' });
        }
    // Forward the image to the ML service (use /predict endpoint)
    // Use local ML service for prediction
    // Use IPv4 address for ML service to avoid IPv6 connection issues
    const mlResponse = await axios.post('http://127.0.0.1:8000/predict', { image });
    res.json(mlResponse.data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'ML service error' });
    }
});

module.exports = router;

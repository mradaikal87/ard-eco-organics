const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload'); // adjust path as needed

// For single file upload (change field name accordingly)
router.post('/upload', upload.single('file'), (req, res) => {
  try {
    // Multer stores the file info in req.file
    const uploadedFile = req.file;

    if (!uploadedFile) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // You can now store the file path in MongoDB or respond to client
    const filePath = uploadedFile.path.replace(/\\/g, '/'); // Normalize path on Windows

    res.status(200).json({
      message: 'File uploaded successfully',
      filePath: filePath
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

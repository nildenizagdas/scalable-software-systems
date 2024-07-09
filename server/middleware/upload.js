const { Storage } = require("@google-cloud/storage");
const multer = require("multer");
const multerGCS = require("multer-gcs");

const storage = new Storage({
  projectId: "your-project-id",
  keyFilename: "./path/to/your/service-account-key.json", // Path to your GCP service account key file
});

const bucketName = "your-bucket-name"; // Replace with your GCS bucket name

const upload = multer({
  storage: multerGCS({
    storageBucket: bucketName,
    bucket: (req, file, cb) => {
      cb(null, bucketName);
    },
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  }),
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
      cb(null, true);
    } else {
      cb(null, false);
    }
  },
});

module.exports = upload;

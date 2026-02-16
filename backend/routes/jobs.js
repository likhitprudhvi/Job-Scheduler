const express = require("express");
const router = express.Router();
const controller = require("../controllers/jobController");
const jobController = require("../controllers/jobController");


router.post("/", controller.createJob);
router.get("/", controller.getJobs);
router.get("/:id", controller.getJobById);
router.post("/run-job/:id", controller.runJob);
router.put("/:id/status", jobController.updateStatus);


module.exports = router;

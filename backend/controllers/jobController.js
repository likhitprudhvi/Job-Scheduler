const db = require("../db");
const axios = require("axios");

exports.createJob = (req, res) => {
  const { taskName, payload, priority } = req.body;

  db.query(
    "INSERT INTO jobs(taskName,payload,priority,status) VALUES(?,?,?,?)",
    [taskName, JSON.stringify(payload), priority, "pending"],
    () => res.json({ message: "Job Created" })
  );
};

exports.getJobs = (req, res) => {
  db.query("SELECT * FROM jobs", (err, rows) => res.json(rows));
};

exports.getJobById = (req, res) => {
  db.query("SELECT * FROM jobs WHERE id=?", [req.params.id], (err, rows) =>
    res.json(rows[0])
  );
};

exports.runJob = async (req, res) => {
  const id = req.params.id;

  await db.promise().query("UPDATE jobs SET status='running' WHERE id=?", [id]);

  setTimeout(async () => {
    await db.promise().query("UPDATE jobs SET status='completed' WHERE id=?", [id]);

    const [job] = await db.promise().query("SELECT * FROM jobs WHERE id=?", [id]);

    await axios.post("https://webhook.site/0b2be859-f3c7-4792-89fe-f0b8ae3d9f10", {
      jobId: id,
      taskName: job[0].taskName,
      priority: job[0].priority,
      payload: job[0].payload,
      completedAt: new Date()
    });

    console.log("Webhook sent");

  }, 3000);

  res.json({ message: "Job Running" });
};
exports.updateStatus = (req, res) => {
  const { status } = req.body;

  db.query(
    "UPDATE jobs SET status=? WHERE id=?",
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Status updated" });
    }
  );
};


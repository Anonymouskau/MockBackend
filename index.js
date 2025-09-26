import express from "express";
import patients from "./mocks/patients.json" assert { type: "json" };
import patientDetails from "./mocks/patient_details.json" assert { type: "json" };
import sessions from "./mocks/sessions.json" assert { type: "json" };
import templates from "./mocks/templates.json" assert { type: "json" };

const app = express();
app.use(express.json());

// ---- Patient Management ----
app.get("/v1/patients", (req, res) => res.json(patients));

app.post("/v1/add-patient-ext", (req, res) => {
  res.status(201).json({
    patient: {
      id: "patient_123",
      name: req.body.name || "John Doe",
      user_id: req.body.userId || "user_123",
      pronouns: null
    }
  });
});

app.get("/v1/patient-details/:id", (req, res) => res.json(patientDetails));
app.get("/v1/fetch-session-by-patient/:id", (req, res) => res.json(sessions));
app.get("/v1/all-session", (req, res) => res.json(sessions));

// ---- Template Management ----
app.get("/v1/fetch-default-template-ext", (req, res) => res.json(templates));

// ---- Recording Management ----
app.post("/v1/upload-session", (req, res) => res.status(201).json({ id: "session_123" }));

app.post("/v1/get-presigned-url", (req, res) => res.json({
  url: "https://storage.googleapis.com/bucket/path/to/file",
  gcsPath: "sessions/session_123/chunk_1.wav",
  publicUrl: "https://storage.googleapis.com/bucket/public/path/to/file"
}));

app.post("/v1/notify-chunk-uploaded", (req, res) => res.json({}));

// Root
app.get("/", (req, res) => res.json({ message: "MediNote Mock API running" }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Mock API running on port ${PORT}`));

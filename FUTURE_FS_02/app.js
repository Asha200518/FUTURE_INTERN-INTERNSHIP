const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());

// Mock Data for CRM Leads
let leads = [
  {
    id: 1,
    name: "Asha M.",
    email: "asha@example.com",
    source: "Portfolio",
    status: "New",
  },
  {
    id: 2,
    name: "Sample Client",
    email: "client@business.com",
    source: "Contact Form",
    status: "Contacted",
  },
];

// Route to serve the Frontend (Dashboard)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// API Route to get lead listing [cite: 88]
app.get("/api/leads", (req, res) => {
  res.json(leads);
});

// API Route to update lead status (New / Contacted / Converted) [cite: 89]
app.post("/api/leads/update", (req, res) => {
  const { id, newStatus } = req.body;
  const lead = leads.find((l) => l.id === id);
  if (lead) {
    lead.status = newStatus;
    return res.json({ message: "Status updated successfully", lead });
  }
  res.status(404).json({ message: "Lead not found" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`CRM Server running on http://localhost:${PORT}`);
  console.log(`Visit http://localhost:3000 to see your Dashboard!`);
});

const leadForm = document.getElementById("lead-form");
const formNote = document.getElementById("form-note");
const yearEl = document.getElementById("year");
const emailBackupBtn = document.getElementById("email-backup");
const businessEmail = "davidhabour@bushdoctor.net";

function getLeadDetails() {
  const name = document.getElementById("name")?.value.trim();
  const phone = document.getElementById("phone")?.value.trim();
  const suburb = document.getElementById("suburb")?.value.trim();
  const service = document.getElementById("service")?.value.trim();
  const message = document.getElementById("message")?.value.trim();
  return { name, phone, suburb, service, message };
}

function buildLeadText(details) {
  return [
    "New Bush Doctor Website Lead",
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Suburb/Area: ${details.suburb}`,
    `Service: ${details.service}`,
    `Project Details: ${details.message}`,
  ].join("\n");
}

function hasAllLeadFields(details) {
  return !!(details.name && details.phone && details.suburb && details.service && details.message);
}

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

if (leadForm) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const details = getLeadDetails();

    if (!hasAllLeadFields(details)) {
      formNote.textContent = "Please complete all fields before sending.";
      return;
    }

    const text = buildLeadText(details);

    const waUrl = `https://wa.me/27785931337?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    formNote.textContent = "Opening WhatsApp...";
    leadForm.reset();
  });
}

if (emailBackupBtn) {
  emailBackupBtn.addEventListener("click", () => {
    const details = getLeadDetails();

    if (!hasAllLeadFields(details)) {
      formNote.textContent = "Complete all fields so we can pre-fill the email backup.";
      return;
    }

    const subject = "New Bush Doctor Website Lead";
    const body = buildLeadText(details);
    const mailtoUrl = `mailto:${businessEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    formNote.textContent = "Opening your email app for backup sending...";
  });
}

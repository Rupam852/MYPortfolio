import { jsPDF } from "jspdf";
import { experiences, profile, projects, skillGroups } from "@/data/portfolio";

/**
 * Generates and downloads an ATS-friendly PDF resume directly from portfolio data.
 * Uses email and profile links for contact (no phone number).
 */
export function downloadResumePdf() {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 44) {
      doc.addPage();
      y = 48;
    }
  };

  const addSectionHeading = (title: string) => {
    ensureSpace(28);
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(79, 70, 229);
    doc.text(title.toUpperCase(), margin, y);
    y += 5;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.75);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  const addWrappedText = (
    text: string,
    fontSize: number,
    style: "normal" | "bold" | "italic" = "normal",
    color: [number, number, number] = [30, 41, 59],
    lineHeight = 14,
    indent = 0
  ) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxWidth - indent) as string[];
    ensureSpace(lines.length * lineHeight);
    doc.text(lines, margin + indent, y);
    y += lines.length * lineHeight;
  };

  // Header: Name & Role
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(profile.name, margin, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(71, 85, 105);
  doc.text(profile.role, margin, y);
  y += 15;

  // Contact line (Email + Links, no phone number)
  const contactLine = `${profile.email}  •  github.com/${profile.handle}  •  linkedin.com/in/rupam-bairagya  •  ${profile.location}`;
  addWrappedText(contactLine, 9, "normal", [71, 85, 105], 12);
  y += 4;

  // Summary
  addSectionHeading("Summary");
  addWrappedText(profile.bio, 9.5, "normal", [51, 65, 85], 13.5);

  // Technical Skills
  addSectionHeading("Technical Skills");
  for (const group of skillGroups) {
    ensureSpace(16);
    const line = `${group.title}: ${group.items.join(", ")}`;
    addWrappedText(line, 9.5, "normal", [30, 41, 59], 13.5);
    y += 2;
  }

  // Experience & Education
  addSectionHeading("Experience & Education");
  for (const exp of experiences) {
    ensureSpace(34);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(exp.title, margin, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(exp.period, pageWidth - margin, y, { align: "right" });
    y += 13;

    addWrappedText(exp.subtitle, 9, "italic", [71, 85, 105], 12);
    y += 2;

    for (const bullet of exp.bullets) {
      addWrappedText(`•  ${bullet}`, 9, "normal", [51, 65, 85], 12.5, 8);
    }
    y += 6;
  }

  // Featured Projects (prioritize flagship projects & include all featured)
  addSectionHeading("Featured Projects");
  const priorityIds = [
    "fasal-drishti-ai",
    "neo-files-transfer",
    "expense-app",
    "omnipdf",
    "ai-career-mentor",
    "gdrive-vault",
    "cloudstream-tv",
    "syncdoc",
    "ledgerguard",
  ];
  const featuredProjects = projects
    .filter((p) => p.featured)
    .sort((a, b) => {
      const ia = priorityIds.indexOf(a.id);
      const ib = priorityIds.indexOf(b.id);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  for (const proj of featuredProjects) {
    ensureSpace(34);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(`${proj.title} — ${proj.subtitle}`, margin, y);
    y += 13;

    addWrappedText(
      `Tech: ${proj.techStack.join(", ")}  |  ${proj.liveLink}`,
      8.5,
      "normal",
      [79, 70, 229],
      11.5
    );
    addWrappedText(proj.description, 9, "normal", [51, 65, 85], 12.5);
    y += 5;
  }

  doc.save("Rupam_Bairagya_Resume.pdf");
}

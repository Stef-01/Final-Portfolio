// A real role played at a stakeholder: actual title + the institution.
export interface RoleRef {
  title: string;
  org: string;
}

// The real roles played at each stakeholder — up to 3 per node, each its own
// card. Titles and institutions are taken verbatim from the role record; edit
// here to tweak wording. Keep each entry to a real title + the institution.
export const stakeholderRoles: Record<string, RoleRef[]> = {
  // Financing · Oversight · Public Health
  // (Investors & Capital intentionally left empty.)
  regulators: [
    { title: "Policy Officer", org: "Department of Social Services, NDIS Outcomes and Research Strategy" },
    { title: "Policy Officer", org: "Department of Social Services, NDIS Financial Policy and Strategy" },
    { title: "Intern", org: "Parliamentary Library, Parliament of Australia" },
  ],
  pubhealth: [
    { title: "Research Assistant and Consultant", org: "WHO GOARN" },
    { title: "Research Assistant", org: "NCEPH, Australian National University" },
  ],
  // Innovation & Supply
  // (Pharmaceuticals and Biotech intentionally left empty.)
  distributor: [
    { title: "Product and Business Development Intern", org: "Adcem Fidson JV and Stanford Seed" },
  ],
  meddev: [
    { title: "Student Project Manager", org: "Microsoft and Stanford Medicine HFTE" },
  ],
  research: [
    { title: "Research Assistant", org: "Han Lab, Stanford QSU" },
    { title: "Research Collaborator", org: "Harvard HSIL" },
  ],
  tech: [
    { title: "Program Lead", org: "TLIA Entrepreneurship Bootcamp, Nigeria" },
    { title: "Mentor", org: "SCPKU Hackathon" },
    { title: "Finalist and Category Winner", org: "Stanford XR Hack the Bay" },
  ],
  healthit: [
    { title: "GenieRX Team Leader", org: "Harvard HSIL" },
    { title: "M.S. Thesis", org: "AI in pharmacogenomic prescribing, Stanford" },
  ],
  // Care Delivery — Providers
  hospitals: [
    { title: "Student Consultant", org: "Stanford Medicine Readmissions project" },
  ],
  physicians: [
    { title: "Clinical Education Project Lead", org: "NOURISH Resident Curriculum" },
    { title: "Doctor of Medicine Student", org: "Macquarie University" },
  ],
  primarycare: [
    { title: "Lead Research Coordinator", org: "NOURISH, Stanford Medicine" },
    { title: "Research Officer", org: "ANU, Aboriginal and Torres Strait Islander preventive health" },
  ],
  // Patients & Community
  patients: [
    { title: "Nursing Assistant", org: "Baxter International, Belconnen Community Health" },
  ],
  advocacy: [
    { title: "Policy Officer", org: "Department of Social Services, National Redress Scheme" },
    { title: "Treasurer", org: "ANU BIPOC Department" },
  ],
};

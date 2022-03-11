export const users = [
  {
    email: "admin@email.com",
    name: "Dr. Shane Davidson",
    role: "administrator",
    permissions: [
      "insurance-tab",
      "fee-schedules",
      "build-care-plan",
      "patient",
      "team-member",
    ],
  },
  {
    email: "test@ishtiak.com",
    name: "Ishtiak Ahmed",
    role: "management",
    permissions: ["insurance", "fee-schedule"],
  },
  {
    email: "test@ishtiak.co",
    name: "Ishtiak",
    role: "management",
    permissions: ["insurance"],
  },
  { email: "john@doe.com", name: "John Doe", role: "patient", permissions: [] },
  { email: "jane@doe.com", name: "Jane Doe", role: "patient", permissions: [] },
];

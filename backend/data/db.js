// ─── Mock Database ────────────────────────────────────────────────────────────
// In production, replace with PostgreSQL / MongoDB

const { v4: uuidv4 } = require("uuid");

const departments = [
  { id: "dept-001", name: "Cardiology", icon: "❤️", description: "Heart and cardiovascular diseases", doctorCount: 4 },
  { id: "dept-002", name: "Neurology", icon: "🧠", description: "Brain, spine and nervous system", doctorCount: 3 },
  { id: "dept-003", name: "Orthopedics", icon: "🦴", description: "Bones, joints and musculoskeletal", doctorCount: 5 },
  { id: "dept-004", name: "Pediatrics", icon: "👶", description: "Medical care for infants and children", doctorCount: 4 },
  { id: "dept-005", name: "Dermatology", icon: "🩺", description: "Skin, hair and nail conditions", doctorCount: 3 },
  { id: "dept-006", name: "Oncology", icon: "🔬", description: "Cancer diagnosis and treatment", doctorCount: 3 },
  { id: "dept-007", name: "Ophthalmology", icon: "👁️", description: "Eye disorders and vision care", doctorCount: 2 },
  { id: "dept-008", name: "General Medicine", icon: "⚕️", description: "Primary care and general health", doctorCount: 6 },
];

const doctors = [
  {
    id: "doc-001", name: "Dr. Adaeze Okonkwo", departmentId: "dept-001", department: "Cardiology",
    specialization: "Interventional Cardiologist", experience: 14, rating: 4.9, reviewCount: 312,
    avatar: "AO", fee: 15000, bio: "Pioneer in minimally invasive cardiac procedures with over 1,400 successful surgeries.",
    education: "MBBS, FMCP (Cardiology) — University of Lagos", languages: ["English", "Igbo"],
    available: true,
  },
  {
    id: "doc-002", name: "Dr. Emeka Chukwu", departmentId: "dept-001", department: "Cardiology",
    specialization: "Electrophysiologist", experience: 10, rating: 4.7, reviewCount: 198,
    avatar: "EC", fee: 12000, bio: "Specialist in cardiac rhythm disorders and pacemaker implantation.",
    education: "MBBS, FMCP — UNTH Enugu", languages: ["English", "Igbo"],
    available: true,
  },
  {
    id: "doc-003", name: "Dr. Fatima Al-Hassan", departmentId: "dept-002", department: "Neurology",
    specialization: "Neurologist & Stroke Specialist", experience: 12, rating: 4.8, reviewCount: 245,
    avatar: "FA", fee: 13500, bio: "Expert in stroke management, epilepsy, and movement disorders.",
    education: "MBBS, FMCP (Neurology) — ABU Zaria", languages: ["English", "Hausa", "Arabic"],
    available: true,
  },
  {
    id: "doc-004", name: "Dr. Babatunde Adeola", departmentId: "dept-002", department: "Neurology",
    specialization: "Neurosurgeon", experience: 16, rating: 4.9, reviewCount: 187,
    avatar: "BA", fee: 20000, bio: "Fellowship-trained neurosurgeon specializing in brain tumor resection.",
    education: "MBBS, FWACS — University of Ibadan", languages: ["English", "Yoruba"],
    available: false,
  },
  {
    id: "doc-005", name: "Dr. Ngozi Eze", departmentId: "dept-003", department: "Orthopedics",
    specialization: "Joint Replacement Surgeon", experience: 11, rating: 4.6, reviewCount: 276,
    avatar: "NE", fee: 14000, bio: "Specialist in hip and knee replacement with robotic-assisted techniques.",
    education: "MBBS, FWACS (Orthopaedics) — LUTH", languages: ["English", "Igbo"],
    available: true,
  },
  {
    id: "doc-006", name: "Dr. Usman Garba", departmentId: "dept-003", department: "Orthopedics",
    specialization: "Sports Medicine & Arthroscopy", experience: 8, rating: 4.7, reviewCount: 152,
    avatar: "UG", fee: 11000, bio: "Sports injury specialist, team physician for national athletics federation.",
    education: "MBBS, FWACS — USMAN Danfodio University", languages: ["English", "Hausa"],
    available: true,
  },
  {
    id: "doc-007", name: "Dr. Chiamaka Obi", departmentId: "dept-004", department: "Pediatrics",
    specialization: "Pediatric Intensivist", experience: 9, rating: 4.8, reviewCount: 320,
    avatar: "CO", fee: 10000, bio: "Dedicated to critical care for neonates and children.",
    education: "MBBS, FMCP (Paediatrics) — UNTH Enugu", languages: ["English", "Igbo"],
    available: true,
  },
  {
    id: "doc-008", name: "Dr. Yetunde Afolabi", departmentId: "dept-005", department: "Dermatology",
    specialization: "Cosmetic & Medical Dermatologist", experience: 7, rating: 4.5, reviewCount: 214,
    avatar: "YA", fee: 9500, bio: "Expert in hyperpigmentation, acne management, and laser dermatology.",
    education: "MBBS, FMCP (Dermatology) — UCH Ibadan", languages: ["English", "Yoruba"],
    available: true,
  },
  {
    id: "doc-009", name: "Dr. Chidi Nwosu", departmentId: "dept-006", department: "Oncology",
    specialization: "Medical Oncologist", experience: 13, rating: 4.9, reviewCount: 167,
    avatar: "CN", fee: 18000, bio: "Specializes in chemotherapy protocols and targeted cancer therapies.",
    education: "MBBS, FMCP (Oncology) — UNILAG", languages: ["English", "Igbo"],
    available: true,
  },
  {
    id: "doc-010", name: "Dr. Amina Suleiman", departmentId: "dept-008", department: "General Medicine",
    specialization: "Internal Medicine Physician", experience: 6, rating: 4.4, reviewCount: 398,
    avatar: "AS", fee: 7500, bio: "Primary care physician focused on preventive medicine and chronic disease management.",
    education: "MBBS, FMCP — University of Maiduguri", languages: ["English", "Hausa", "Kanuri"],
    available: true,
  },
  {
    id: "doc-011", name: "Dr. Oluwaseun Bello", departmentId: "dept-008", department: "General Medicine",
    specialization: "Family Medicine", experience: 5, rating: 4.3, reviewCount: 289,
    avatar: "OB", fee: 6500, bio: "Compassionate family physician committed to holistic patient wellness.",
    education: "MBBS, FMCGP — Lagos State University", languages: ["English", "Yoruba"],
    available: true,
  },
  {
    id: "doc-012", name: "Dr. Kelechi Okafor", departmentId: "dept-007", department: "Ophthalmology",
    specialization: "Vitreoretinal Surgeon", experience: 15, rating: 4.8, reviewCount: 143,
    avatar: "KO", fee: 16000, bio: "Expert in retinal detachment repair and diabetic eye disease treatment.",
    education: "MBBS, FWACS (Ophthalmology) — University of Nigeria", languages: ["English", "Igbo"],
    available: true,
  },
];

// Generate time slots for the next 14 days
function generateSlots(doctorId) {
  const slots = [];
  const times = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];
  const today = new Date();

  for (let d = 1; d <= 14; d++) {
    const date = new Date(today);
    date.setDate(today.getDate() + d);
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 0) continue; // Skip Sundays

    const dateStr = date.toISOString().split("T")[0];
    const daySlots = times.filter(() => Math.random() > 0.35); // random availability

    daySlots.forEach((time) => {
      slots.push({
        id: uuidv4(),
        doctorId,
        date: dateStr,
        time,
        available: true,
        booked: false,
      });
    });
  }
  return slots;
}

let schedules = {};
doctors.forEach((doc) => {
  schedules[doc.id] = generateSlots(doc.id);
});

// Appointments store
let appointments = [];

module.exports = { departments, doctors, schedules, appointments };
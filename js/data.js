/* ============================================================
   SehatCare Clinic & Hospital — DEMO / SAMPLE DATA
   Ye sara data sirf dikhane aur test karne ke liye hai.
   Real hospital ka schedule nahi hai.
   ============================================================ */

const CLINIC = {
  name: "SehatCare Clinic & Hospital",
  opdHours: { open: 9, close: 21 }, // 9:00 AM – 9:00 PM (24h format)
  breakHours: { start: 14, end: 17 }, // 2 PM – 5 PM break / lunch
  // 0 = Sunday … 6 = Saturday
  weeklyTimings: [
    { day: 0, name: "Sunday",    open: false, note: "OPD band — sirf Emergency" },
    { day: 1, name: "Monday",    open: true,  note: "Full OPD" },
    { day: 2, name: "Tuesday",   open: true,  note: "Full OPD" },
    { day: 3, name: "Wednesday", open: true,  note: "Full OPD" },
    { day: 4, name: "Thursday",  open: true,  note: "Full OPD" },
    { day: 5, name: "Friday",    open: true,  note: "Jumma break 1–2:30 PM" },
    { day: 6, name: "Saturday",  open: true,  note: "Half day, 9 AM–2 PM" }
  ]
};

const SERVICES = [
  { icon: "stethoscope", title: "General OPD", text: "Rozana general physician consultation — fever, flu, routine checkup." },
  { icon: "heart", title: "Cardiology", text: "Heart ka complete checkup, ECG aur blood pressure management." },
  { icon: "baby", title: "Child Care", text: "Bachon ki vaccination, growth monitoring aur treatment." },
  { icon: "flask", title: "Laboratory", text: "Blood tests, urine tests aur reports same day." },
  { icon: "pill", title: "Pharmacy", text: "OPD timings ke saath 24/7 emergency medicines available." },
  { icon: "bone", title: "Orthopedic", text: "Haddi aur joint problems ka ilaaj, X-ray facility." },
  { icon: "eye", title: "Eye Clinic", text: "Aankhon ka muaina, vision test aur glasses ka setup." },
  { icon: "ambulance", title: "24/7 Emergency", text: "Har waqt khuli emergency — ambulance bhi available." }
];

const DEPARTMENTS = [
  { icon: "stethoscope", name: "General Medicine" },
  { icon: "heart", name: "Cardiology" },
  { icon: "baby", name: "Pediatrics" },
  { icon: "bone", name: "Orthopedics" },
  { icon: "eye", name: "Ophthalmology" },
  { icon: "flask", name: "Pathology / Lab" },
  { icon: "brain", name: "Neurology" },
  { icon: "ambulance", name: "Emergency & Trauma" }
];

// days: 0=Sunday … 6=Saturday. Fees PKR mein (demo).
const DOCTORS = [
  { id: "d1", name: "Dr. Ayesha Khan", spec: "General Physician", dept: "General Medicine", fee: 1500, days: [1,2,3,4,6], time: "9 AM – 1 PM" },
  { id: "d2", name: "Dr. Imran Ahmed", spec: "Cardiologist", dept: "Cardiology", fee: 3000, days: [1,3,5], time: "5 PM – 9 PM" },
  { id: "d3", name: "Dr. Sana Malik", spec: "Pediatrician", dept: "Pediatrics", fee: 2000, days: [1,2,4,5], time: "10 AM – 2 PM" },
  { id: "d4", name: "Dr. Bilal Hussain", spec: "Orthopedic Surgeon", dept: "Orthopedics", fee: 2500, days: [2,4,6], time: "5 PM – 9 PM" },
  { id: "d5", name: "Dr. Fatima Noor", spec: "Eye Specialist", dept: "Ophthalmology", fee: 1800, days: [1,3,6], time: "9 AM – 12 PM" },
  { id: "d6", name: "Dr. Usman Tariq", spec: "Pathologist", dept: "Pathology / Lab", fee: 1000, days: [1,2,3,4,5,6], time: "9 AM – 5 PM" },
  { id: "d7", name: "Dr. Hina Raza", spec: "Neurologist", dept: "Neurology", fee: 3500, days: [3,5], time: "6 PM – 9 PM" },
  { id: "d8", name: "Dr. Kamran Sheikh", spec: "Emergency Consultant", dept: "Emergency & Trauma", fee: 2000, days: [0,1,2,3,4,5,6], time: "24 hours on-call" }
];

const FAQS = [
  { q: "Appointment kaise book hota hai?", a: "Is page par booking form bharein: naam, mobile number, doctor, date aur time slot. Confirm hone par aap ko reference number mil jayega jo reception par dikhana hoga." },
  { q: "Kya online booking free hai?", a: "Ji haan, booking bilkul free hai. Aap sirf doctor ki consultation fees clinic par ada karein ge." },
  { q: "OPD ke timings kya hain?", a: "Monday se Thursday 9 AM se 9 PM tak (2–5 PM break), Friday Jumma break ke saath, aur Saturday 9 AM se 2 PM tak. Sunday OPD band hai, Emergency 24/7 khuli rehti hai." },
  { q: "Emergency mein kya karein?", a: "Foran clinic aayein ya 042-111-734-282 par call karein. Emergency ward 24 ghante, 7 din khula rehta hai." },
  { q: "Lab reports same day milti hain?", a: "Zyada tar routine blood aur urine tests ki reports same shaam tak ready ho jati hain. Special tests ke liye 24–48 lagte hain." },
  { q: "Kya ye website ki booking real hai?", a: "Nahi — ye demo project hai. Sara data sample hai, sirf website ka design aur features dikhane ke liye." }
];
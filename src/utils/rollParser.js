// ─────────────────────────────────────────────────
//  KIIT Roll Number Parser
//  Format  : numeric only, 5–8 digits
//  Example : 23051438  →  3rd Year, passes 2027
//
//  Academic year runs June → June
//  March 2026 is still inside the 2025–26 session
//  so academicYearStart = 2025
//
//  Batch mapping (session 2025–26):
//    22xx  →  4th Year  (passes June 2026)
//    23xx  →  3rd Year  (passes June 2027)
//    24xx  →  2nd Year  (passes June 2028)
//    25xx  →  1st Year  (passes June 2029)
//
//  Valid batches for this build: 22 – 25 only
// ─────────────────────────────────────────────────

const VALID_BATCHES = [22, 23, 24, 25]

// Work out which academic year we are currently in.
// Academic year starts in June (month index 5).
// If today is before June → we're still in the session
// that started the previous calendar year.
function getCurrentAcademicYearStart() {
  const now   = new Date()
  const year  = now.getFullYear()   // e.g. 2026
  const month = now.getMonth()      // 0-indexed (Jan=0, Jun=5)

  // Before June → session started last calendar year
  return month < 5 ? year - 1 : year
  // March 2026 → month = 2 → returns 2025  ✓
  // August 2026 → month = 7 → returns 2026  ✓
}

export function parseRollNumber(roll) {
  if (!roll || typeof roll !== 'string') return null

  const cleaned = roll.trim()

  // Must be digits only
  if (!/^\d+$/.test(cleaned)) {
    return {
      error: true,
      message: 'Roll number must contain digits only — no letters or symbols.',
    }
  }

  // Must be 5–8 digits
  if (cleaned.length < 5 || cleaned.length > 8) {
    return {
      error: true,
      message: `Roll number must be 5 to 8 digits. You entered ${cleaned.length}.`,
    }
  }

  const prefix = parseInt(cleaned.substring(0, 2))  // e.g. 23

  // Below 22 — passed out batch
  if (prefix < 22) {
    return {
      error: true,
      message: `Batch 20${prefix} has already graduated. Access not permitted.`,
    }
  }

  // Above 25 — not yet enrolled
  if (prefix > 25) {
    return {
      error: true,
      message: `Batch 20${prefix} is not yet enrolled. Access not permitted.`,
    }
  }

  const admissionYear  = 2000 + prefix         // 2023
  const passingYear    = admissionYear + 4      // 2027  (4-year B.Tech)
  const sessionStart   = getCurrentAcademicYearStart()  // 2025
  const yearInCollege  = sessionStart - admissionYear + 1

  // Clamp 1–4 just in case
  const clamped = Math.min(Math.max(yearInCollege, 1), 4)

  const yearLabels = {
    1: '1st Year',
    2: '2nd Year',
    3: '3rd Year',
    4: '4th Year',
  }

  const semesterMap = {
    1: 'Semester 1 & 2',
    2: 'Semester 3 & 4',
    3: 'Semester 5 & 6',
    4: 'Semester 7 & 8',
  }

  return {
    error:         false,
    raw:           cleaned,
    prefix,                              // 23
    admissionYear,                       // 2023
    passingYear,                         // 2027
    batchTag:      `${admissionYear}–${passingYear}`,  // "2023–2027"
    yearInCollege: clamped,              // 3
    yearLabel:     yearLabels[clamped],  // "3rd Year"
    semester:      semesterMap[clamped], // "Semester 5 & 6"
    session:       `${sessionStart}–${sessionStart + 1}`,  // "2025–2026"
    branch:        'CSE',
  }
}

// ─── Password validator ───────────────────────────
export function validatePassword(password) {
  const errors = []
  if (password.length < 8)       errors.push('At least 8 characters required')
  if (!/[A-Z]/.test(password))   errors.push('At least 1 uppercase letter (A–Z)')
  if (!/[0-9]/.test(password))   errors.push('At least 1 number (0–9)')
  return errors
}

// ─── KIIT email validator ─────────────────────────
export function validateKIITEmail(email) {
  return /^[^\s@]+@kiit\.ac\.in$/i.test(email.trim())
}

// ─── Subjects per year — CSE ──────────────────────
export function getBatchSubjects(yearInCollege) {
  const map = {
    1: [
      'Engineering Mathematics I',
      'Engineering Physics',
      'Programming in C',
      'Engineering Drawing',
      'English Communication',
      'Workshop Practice',
    ],
    2: [
      'Data Structures & Algorithms',
      'Object Oriented Programming',
      'Computer Organization & Architecture',
      'Discrete Mathematics',
      'Digital Electronics',
      'Software Engineering',
    ],
    3: [
      'Design & Analysis of Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Theory of Computation',
      'Web Technologies',
    ],
    4: [
      'Machine Learning',
      'Cloud Computing',
      'Information Security',
      'Major Project',
      'Professional Elective I',
      'Professional Elective II',
    ],
  }
  return map[yearInCollege] || map[1]
}

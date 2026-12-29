export function getGrade(marks) {
  if (marks >= 85) return "A+";
  if (marks >= 75) return "A";
  if (marks >= 70) return "A-";
  if (marks >= 65) return "B+";
  if (marks >= 60) return "B";
  if (marks >= 55) return "B-";
  if (marks >= 50) return "C+";
  if (marks >= 45) return "C";
  if (marks >= 40) return "C-";
  if (marks >= 35) return "D+";
  if (marks >= 30) return "D";
  return "E";
}

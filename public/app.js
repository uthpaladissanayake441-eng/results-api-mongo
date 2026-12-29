const form = document.getElementById("add-form");
const nameInput = document.getElementById("name");
const marksInput = document.getElementById("marks");
const message = document.getElementById("message");
const rows = document.getElementById("rows");
const summary = document.getElementById("summary");

function showMessage(text, isError) {
  message.textContent = text;
  message.className = isError ? "error" : "ok";
}

function showStudents(students) {
  rows.textContent = "";
  for (const s of students) {
    const tr = document.createElement("tr");
    if (s.marks < 40) tr.className = "fail";
    for (const value of [s.name, s.marks, s.grade]) {
      const td = document.createElement("td");
      td.textContent = value;
      tr.append(td);
    }
    const td = document.createElement("td");
    const button = document.createElement("button");
    button.textContent = "Remove";
    button.className = "remove";
    button.addEventListener("click", () => removeStudent(s.id));
    td.append(button);
    tr.append(td);
    rows.append(tr);
  }
}

async function loadAll() {
  try {
    const [listRes, sumRes] = await Promise.all([
      fetch("/api/students"),
      fetch("/api/students/summary"),
    ]);
    if (!listRes.ok || !sumRes.ok) throw new Error("Server error");
    showStudents(await listRes.json());
    const s = await sumRes.json();
    summary.textContent = `Students: ${s.count} | Average: ${s.average} | Highest: ${s.highest} | Passed: ${s.passed}`;
  } catch {
    showMessage("Could not load students. Is the server running?", true);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const body = {
    name: nameInput.value,
    marks: marksInput.value === "" ? undefined : Number(marksInput.value),
  };
  const res = await fetch("/api/students", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) {
    showMessage(data.errors ? data.errors.join(" ") : data.error, true);
    return;
  }
  form.reset();
  showMessage(`${data.name} added.`, false);
  loadAll();
});

async function removeStudent(id) {
  const res = await fetch(`/api/students/${id}`, { method: "DELETE" });
  if (res.ok) loadAll();
}

loadAll();

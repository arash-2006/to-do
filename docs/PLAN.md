# 🎯 To-Do App Projektplan

## Projektübersicht

Eine niedliche, minimalistische To-Do-App, die mit reinem HTML, CSS und JavaScript gebaut ist. Benutzer können Aufgaben hinzufügen, abschließen, bearbeiten und löschen mit einer schönen, benutzerfreundlichen Oberfläche.

**Stack:** HTML, CSS, Vanilla JavaScript (Keine Frameworks!)
**Design-Ziel:** Niedlich, modern und minimalistisch

---

## 📋 Aufgabenliste

### **Aufgabe 1: HTML-Struktur erstellen (index.html)**

**Ziel:** Einrichtung der Basis HTML-Datei mit allen erforderlichen Elementen für die App.

**Schritte:**

- Erstellen Sie eine neue Datei namens `index.html` in Ihrem Projektordner
- Fügen Sie das HTML5-Boilerplate hinzu (mit korrektem Doctype, Meta-Tags, etc.)
- Erstellen Sie einen Haup-Container für Ihre App
- Fügen Sie ein Eingabefeld für neue Aufgaben hinzu
- Fügen Sie einen Button zum Hinzufügen von Aufgaben hinzu
- Fügen Sie ein List-Element zum Anzeigen von Aufgaben hinzu

**Code-Beispiel:**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Cute To-Do App</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div class="container">
      <h1>✨ My Tasks</h1>

      <div class="input-area">
        <input
          type="text"
          id="taskInput"
          placeholder="Add a new task..."
          autocomplete="off"
        />
        <button id="addBtn">Add Task</button>
      </div>

      <ul id="taskList" class="task-list">
        <!-- Tasks will appear here -->
      </ul>

      <div class="stats">
        <p>
          <span id="completedCount">0</span> completed •
          <span id="totalCount">0</span> total
        </p>
      </div>
    </div>

    <script src="script.js"></script>
  </body>
</html>
```

---

### **Aufgabe 2: CSS-Design erstellen (style.css)**

**Ziel:** Machen Sie Ihre App niedlich und attraktiv mit Farben, Schriftarten und Abstängen.

**Schritte:**

- Erstellen Sie eine Datei namens `style.css` in Ihrem Projektordner
- Gestalten Sie das Gesamtlayout und den Container
- Styles für den Eingabebereich für das Hinzufügen von Aufgaben
- Styles für einzelne Aufgabenelemente mit Hover-Effekten
- Fügen Sie niedliche Farben und Schriftarten hinzu
- Machen Sie es responsiv (funktioniert auf verschiedenen Bildschirmgrößen)

**Code-Beispiel:**

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.container {
  background: white;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  padding: 30px;
  width: 100%;
  max-width: 500px;
}

h1 {
  color: #333;
  margin-bottom: 20px;
  text-align: center;
  font-size: 28px;
}

.input-area {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

input {
  flex: 1;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
}

input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 5px rgba(102, 126, 234, 0.2);
}

button {
  padding: 12px 25px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

button:active {
  transform: translateY(0);
}

.task-list {
  list-style: none;
  margin-bottom: 20px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 10px;
  transition: all 0.3s;
}

.task-item:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.task-item.completed .task-text {
  text-decoration: line-through;
  color: #999;
}

.checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: #667eea;
}

.task-text {
  flex: 1;
  color: #333;
  font-size: 16px;
}

.delete-btn {
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.delete-btn:hover {
  background: #ff5252;
  transform: scale(1.05);
}

.stats {
  text-align: center;
  color: #999;
  font-size: 14px;
  border-top: 1px solid #e0e0e0;
  padding-top: 15px;
}

@media (max-width: 600px) {
  .container {
    padding: 20px;
  }

  h1 {
    font-size: 24px;
  }
}
```

---

### **Aufgabe 3: JavaScript-Funktionalität erstellen (script.js)**

**Ziel:** Lassen Sie die App funktionieren! Aufgaben hinzufügen, entfernen und abschließen.

**Schritte:**

- Erstellen Sie eine Datei namens `script.js` in Ihrem Projektordner
- Rufen Sie Referenzen zu HTML-Elementen ab
- Erstellen Sie eine Funktion zum Hinzufügen neuer Aufgaben
- Erstellen Sie eine Funktion zum Löschen von Aufgaben
- Erstellen Sie eine Funktion zum Markieren von Aufgaben als abgeschlossen
- Fügen Sie die Funktionalität zum Speichern von Aufgaben im Browser-Speicher hinzu
- Laden Sie Aufgaben beim Öffnen der Seite

**Code-Beispiel:**

```javascript
// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const completedCount = document.getElementById("completedCount");
const totalCount = document.getElementById("totalCount");

// Array to store tasks
let tasks = [];

// Load tasks from browser storage when page opens
function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = JSON.parse(saved);
    renderTasks();
  }
}

// Save tasks to browser storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  // Check if input is empty
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create task object
  const task = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  // Add to tasks array
  tasks.push(task);

  // Clear input
  taskInput.value = "";

  // Save and render
  saveTasks();
  renderTasks();
}

// Delete a task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

// Toggle task completion status
function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }
}

// Render/display all tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    // Create list item
    const li = document.createElement("li");
    li.className = "task-item";
    if (task.completed) {
      li.classList.add("completed");
    }

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    // Create task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    // Add elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add to task list
    taskList.appendChild(li);
  });

  // Update stats
  updateStats();
}

// Update task statistics
function updateStats() {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;

  completedCount.textContent = completed;
  totalCount.textContent = total;
}

// Event listeners
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Load tasks when page opens
loadTasks();
```

---

## 🚀 Erste Schritte

### **Schritt-für-Schritt-Setup:**

1. **Erstellen Sie einen Ordner** für Ihr Projekt (Sie haben bereits einen!)
2. **Erstellen Sie index.html** → Kopieren Sie den HTML-Code oben und speichern Sie ihn
3. **Erstellen Sie style.css** → Kopieren Sie den CSS-Code oben und speichern Sie ihn
4. **Erstellen Sie script.js** → Kopieren Sie den JavaScript-Code oben und speichern Sie ihn
5. **Öffnen Sie index.html in Ihrem Browser** → Klicken Sie mit der rechten Maustaste auf die Datei und wählen Sie "Mit Browser öffnen" oder ziehen Sie sie in Ihren Browser
6. **Testen Sie es!** → Versuchen Sie, Aufgaben hinzuzufügen, abzuschließen und zu löschen

---

## 💡 Wichtige Konzepte erklärt

### **Was macht `localStorage`?**

Es speichert Ihre Aufgaben im Browser, damit sie nicht verschwinden, wenn Sie die Seite aktualisieren.

### **Was macht `trim()`?**

Es entfernt Leerzeichen vom Anfang und Ende des Textes.

### **Was macht `filter()`?**

Es erstellt ein neues Array nur mit Elementen, die eine Bedingung erfüllen (wird zum Löschen von Aufgaben verwendet).

### **Was ist `querySelector` vs `getElementById`?**

Beide finden Elemente, aber `getElementById` ist einfacher und schneller, wenn Sie eine ID haben.

---

## 🎨 Design-Ideen für mehr Niedlichkeit

- Fügen Sie Emojis zum Titel hinzu (✨, 🎯, 📝, etc.)
- Verwenden Sie Pastellfarben statt heller Farben
- Fügen Sie abgerundete Ecken zu Schaltflächen und Eingaben hinzu
- Fügen Sie Schatten hinzu, um einen 3D-Effekt zu erzeugen
- Verwenden Sie Google Fonts für schönere Text
- Fügen Sie Animationen hinzu, wenn Aufgaben angezeigt/gelöscht werden
- Ändern Sie den Cursor auf ein niedliches Symbol beim Hover

---

## 📚 Nächste Schritte (Nachdem die Basis-App funktioniert)

- [ ] Bearbeitungsfunktion hinzufügen
- [ ] Kategorien oder Tags hinzufügen
- [ ] Fälligkeitsdaten hinzufügen
- [ ] Animationen hinzufügen, wenn Aufgaben hinzugefügt/gelöscht werden
- [ ] Einen Dark-Mode-Schalter hinzufügen
- [ ] Drag-and-Drop zum Neuanordnen von Aufgaben hinzufügen
- [ ] Es in eine Progressive Web App (PWA) umwandeln

---

## 🆘 Häufige Anfängerfehler, die zu vermeiden sind

1. **Vergessen, CSS und JS-Dateien zu verlinken** → Überprüfen Sie, dass die Pfade zu `style.css` und `script.js` korrekt sind
2. **Falsche Element-IDs verwenden** → Stelle sicher, dass IDs in HTML mit IDs in JavaScript übereinstimmen
3. **Nicht im Browser testen** → Testen Sie immer nach Änderungen
4. **Vergessen von Semikola** → Gute Praxis, diese zu verwenden (obwohl JavaScript tolerant ist)
5. **Nicht camelCase in JavaScript verwenden** → Verwenden Sie `taskInput` nicht `task_input`

Viel Erfolg mit Ihrem Projekt! 🎉

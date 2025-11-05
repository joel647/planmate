
    // Live clock
    function updateDateTime() {
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const date = now.toLocaleDateString(undefined, {
        weekday: "long", month: "short", day: "numeric", year: "numeric"
      });
      document.getElementById("time").textContent = time;
      document.getElementById("date").textContent = date;
    }
    setInterval(updateDateTime, 1000);
    updateDateTime();

    // Build weekdays
    function buildWeekDays() {
      const weekdaysContainer = document.getElementById("weekdays");
      const today = new Date();
      const currentDay = today.getDay();
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - currentDay);
      const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      weekdaysContainer.innerHTML = "";
      for (let i = 0; i < 7; i++) {
        const dayDate = new Date(startOfWeek);
        dayDate.setDate(startOfWeek.getDate() + i);
        const div = document.createElement("div");
        div.classList.add("day");
        if (i === currentDay) div.classList.add("active");
        div.innerHTML = `<span>${names[i]}</span><div class="date-num">${dayDate.getDate()}</div>`;
        weekdaysContainer.appendChild(div);
      }
    }
    buildWeekDays();

    // Todo logic
    const todoList = document.getElementById("todoList");
    const todoInput = document.getElementById("todoInput");
    const timeInput = document.getElementById("timeInput");
    const addBtn = document.getElementById("addBtn");

    function addTodo() {
      const text = todoInput.value.trim();
      const dueTime = timeInput.value;
      if (!text || !dueTime) return alert("Enter task and time");

      const item = document.createElement("div");
      item.className = "todo-item";
      item.dataset.time = dueTime;
      item.innerHTML = `
        <span>${text}</span>
        <div class="due-time">${dueTime}</div>
        <div class="show">${text}</div>
        <div>
          <button class="doneBtn">✔</button>
          <button class="delBtn">🗑</button>
        </div>
        
      `;
      item.querySelector(".doneBtn").onclick = () => item.classList.toggle("done");
      item.querySelector(".delBtn").onclick = () => item.remove();
      todoList.appendChild(item);
      todoInput.value = "";
      timeInput.value = "";
    }
    addBtn.onclick = addTodo;
    todoInput.addEventListener("keypress", e => e.key === "Enter" && addTodo());

    // Check overdue tasks
    function checkOverdue() {
      const now = new Date();
      const text = todoInput.value.trim();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      document.querySelectorAll(".todo-item").forEach(item => {
        const [h, m] = item.dataset.time.split(":").map(Number);
        const taskMinutes = h * 60 + m;
        if (currentMinutes > taskMinutes && !item.classList.contains("done")) {
          if (!item.classList.contains("overdue")) {
            item.classList.add("overdue");
            // Optional pop-up once
            alert(`⏰ Task "${item.querySelector("span").textContent}" is overdue!`);
              item.querySelector("span").textContent
            item.querySelector("span").textContent = `⏰ Task "${item.querySelector("span").textContent}" is overdue!`
             item.querySelector("span").style.color = 'red'
             console.log(text)
  
          }
        } else {
          item.classList.remove("overdue");
        }
      }); 
    }
    setInterval(checkOverdue, 200); // check every minute
  
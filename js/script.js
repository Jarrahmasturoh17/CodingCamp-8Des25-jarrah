let todos = [];

const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const date = document.getElementById("todoDate");
const tableBody = document.getElementById("todoBody");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (input.value.trim() === "" || date.value === "") {
        alert("Task dan tanggal harus diisi!");
        return;
    }

    const newTodo = {
        id: Date.now(),
        task: input.value,
        date: date.value,
        completed: false
    };

    todos.push(newTodo);
    renderTodo();
    form.reset();
});

function renderTodo(list = todos) {
    tableBody.innerHTML = "";

    if (list.length === 0) {
        tableBody.innerHTML = `
            <tr><td colspan="4" class="empty">No task found</td></tr>
        `;
        return;
    }

    list.forEach(item => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.task}</td>
            <td>${item.date}</td>
            <td>${item.completed ? "Completed" : "Pending"}</td>
            <td>
                <button class="btn-action btn-done" onclick="toggleComplete(${item.id})">Done</button>
                <button class="btn-action btn-delete" onclick="deleteTodo(${item.id})">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function toggleComplete(id) {
    todos = todos.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
    );

    renderTodo();
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodo();
}

function deleteAll() {
    if (confirm("Yakin ingin menghapus semua task?")) {
        todos = [];
        renderTodo();
    }
}

function filterTodos(type) {
    if (type === "all") renderTodo(todos);
}

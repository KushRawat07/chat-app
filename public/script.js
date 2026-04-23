const socket = io();

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

// Ask username once
let username = prompt("Enter your name:");
if (!username) username = "Anonymous";

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (input.value) {
        const data = {
            name: username,
            message: input.value
        };

        socket.emit("chat message", data);
        addMessage(data, true);

        input.value = "";
    }
});

socket.on("chat message", (data) => {
    addMessage(data, false);
});

function addMessage(data, isSelf) {
    const div = document.createElement("div");
    div.classList.add("msg");

    div.textContent = `${data.name}: ${data.message}`;

    if (isSelf) {
        div.style.alignSelf = "flex-end";
        div.style.background = "#005c4b";
    } else {
        div.style.alignSelf = "flex-start";
    }

    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-btn");

function addMessage(message, className) {

    const messageDiv = document.createElement("div");

    messageDiv.className = "message " + className;

    // textContent prevents HTML injection
    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}


async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user-message");

    userInput.value = "";

    sendButton.disabled = true;

    const loadingMessage = document.createElement("div");

    loadingMessage.className = "message bot-message";
    loadingMessage.textContent = "Thinking...";

    chatBox.appendChild(loadingMessage);

    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        loadingMessage.remove();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        addMessage(data.response, "bot-message");

    }

    catch (error) {

        loadingMessage.remove();

        addMessage(
            "Error: " + error.message,
            "bot-message"
        );

    }

    finally {

        sendButton.disabled = false;
        userInput.focus();

    }
}


// Enter key support

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});


// Reset conversation

async function resetChat() {

    try {

        const response = await fetch("/reset", {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("Unable to reset conversation.");
        }

        chatBox.innerHTML = "";

        addMessage(
            "Hello! 👋 Start a new conversation.",
            "bot-message"
        );

    }

    catch (error) {

        addMessage(error.message, "bot-message");

    }

}
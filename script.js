
const WEBHOOK_URL = "https://amizzzz.app.n8n.cloud/webhook/f4337700-aafe-4824-8ec2-2eb8c3341fca";

// HTML Elements
const chatMessages = document.getElementById("chatMessages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const clearChatBtn = document.getElementById("clearChatBtn");
const newChatBtn = document.getElementById("newChatBtn");

// Send message when button is clicked
sendBtn.addEventListener("click", sendMessage);

// Send message when Enter is pressed
messageInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

// Send message to n8n
async function sendMessage() {

    const userMessage = messageInput.value.trim();

    if (!userMessage) {
        return;
    }

    // Display user message
    addMessage(userMessage, "user");

    messageInput.value = "";

    // Show loading message
    const loadingMessage = addMessage("Thinking...", "bot");

    sendBtn.disabled = true;

    try {

        const response = await fetch(WEBHOOK_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: userMessage
            })
        });

        if (!response.ok) {
            throw new Error(
                `Webhook error: ${response.status}`
            );
        }

        const data = await response.json();

        console.log("n8n Response:", data);

        // Read AI response
        const botReply =
            data.reply ||
            data.output ||
            data.text ||
            data.response;

        if (!botReply) {
            throw new Error("AI response is empty");
        }

        // Display AI response
        loadingMessage.textContent = botReply;

    } catch (error) {

        console.error("Chat Error:", error);

        loadingMessage.textContent =
            "Sorry! We are experiencing a connection issue. Please try again later.";

    } finally {

        sendBtn.disabled = false;
        messageInput.focus();

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}


// Add messages to chat window
function addMessage(message, sender) {

    const messageElement = document.createElement("div");

    messageElement.classList.add("message", sender);

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    return messageElement;
}


// Clear conversation
function clearChat() {

    chatMessages.innerHTML = "";

    messageInput.value = "";
}


// Clear Chat button
if (clearChatBtn) {
    clearChatBtn.addEventListener("click", clearChat);
}


// New Conversation button
if (newChatBtn) {
    newChatBtn.addEventListener("click", clearChat);
}

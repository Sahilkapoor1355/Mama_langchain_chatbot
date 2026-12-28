# 🤖 Mama AI – Your Personal AI Assistant

Meet **Mama**, a personal AI assistant I built using Python, Flask, Groq API, and the Qwen language model.

The idea behind Mama is simple: create an AI assistant that can have conversations, understand questions, remember previous messages, and help with everyday tasks.

Whether it's solving a Python problem, learning something new, exploring technology, or getting help with a task, Mama is designed to make things easier through a simple chat interface.

## ✨ What Can Mama Do?

- 🤖 **AI Conversations:** Chat with Mama and get responses powered by the Qwen model.
- 🧠 **Conversation Memory:** Mama can remember previous messages and maintain the context of a conversation.
- 💬 **Simple Chat Interface:** Send messages and receive responses without refreshing the page.
- 🎨 **Clean Design:** A modern dark-themed interface built with HTML and CSS.
- ⚡ **Fast Responses:** Uses Groq to generate AI responses.
- 🔄 **New Chat:** Start a fresh conversation whenever you want.
- 🔐 **Environment Variables:** Keeps API credentials outside the main source code.

## 🛠️ Technologies Behind the Project

Here are the technologies I used to bring Mama to life:

| Technology    | How I Used It                               |
| ------------- | ------------------------------------------- |
| Python        | Main programming language                   |
| Flask         | Building the backend and API routes         |
| Groq API      | Connecting to the AI model                  |
| Qwen LLM      | Generating conversational responses         |
| HTML          | Creating the chat interface                 |
| CSS           | Styling the application                     |
| JavaScript    | Handling messages and chat interactions     |
| python-dotenv | Managing API keys and environment variables |

## 📁 Project Structure

```text
Mama-AI/
│
├── app.py
├── .env
├── requirements.txt
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## 🚀 Getting Started

Want to run Mama on your own computer? Follow these steps.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd Mama-AI
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

### 4. Install the Required Packages

```bash
pip install -r requirements.txt
```

### 5. Set Up Your API Keys

Create a `.env` file in the main project folder and add:

```env
GROQ_API_KEY=your_groq_api_key
SECRET_KEY=your_flask_secret_key
```

You can get your Groq API key from the [Groq Console](https://console.groq.com/).

### 6. Start Mama

Run the following command:

```bash
python app.py
```

Now open your browser and visit:

`http://127.0.0.1:5000/`

That's it! Mama is ready to chat. 🎉

## ⚙️ How It Works

Here's what happens whenever you send Mama a message:

1. You type a question in the chat interface.
2. JavaScript sends your message to the Flask backend.
3. Flask retrieves the conversation history.
4. The Groq API sends the conversation to the Qwen model.
5. The model generates a response.
6. Mama displays the response in the chat window.

The conversation history helps Mama maintain context instead of treating every message as a completely new question.

## 🔒 Security Notes

- Keep your Groq API key inside the `.env` file.
- Never commit `.env` or other private credentials to GitHub.
- Add `.env` and `venv/` to `.gitignore`.

## 👨‍💻 About the Project

Mama is one of my hands-on projects while exploring Generative AI, Python, and LLM application development.

Building this project helped me understand how to connect an LLM with a Flask application, manage conversation history, and create a frontend for an AI-powered application.

I'm looking forward to adding more features and making Mama a more capable personal assistant.

---

**Built with Python, curiosity, and a little help from AI. 💙**

*Meet Mama – More than a chatbot, your personal AI companion.* 🚀

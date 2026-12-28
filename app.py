
from flask import Flask, render_template, request, jsonify, session
from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY")

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

# Conversation memory
chat_memory = {}

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    try:
        message = request.json.get("message", "").strip()

        if not message:
            return jsonify({"error": "Enter a message"}), 400

        chat_id = session.get("chat_id")

        if not chat_id:
            import uuid
            chat_id = str(uuid.uuid4())
            session["chat_id"] = chat_id

        if chat_id not in chat_memory:
            chat_memory[chat_id] = [
                {
                   
                    "role": "system",
                    "content": "Your name is Mama. You are a helpful AI assistant."

                }
            ]

        chat_memory[chat_id].append({
            "role": "user",
            "content": message
        })

        response = client.chat.completions.create(
            model="qwen/qwen3.8-27b",
            messages=chat_memory[chat_id],
            temperature=0.5
        )

        answer = response.choices[0].message.content

        chat_memory[chat_id].append({
            "role": "assistant",
            "content": answer
        })

        return jsonify({"response": answer})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/reset", methods=["POST"])
def reset():

    chat_id = session.get("chat_id")

    if chat_id:
        chat_memory.pop(chat_id, None)

    session.pop("chat_id", None)

    return jsonify({"message": "Chat reset"})


if __name__ == "__main__":
    app.run(debug=True)

from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
from google.genai import types
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

# The genai Client automatically loads the GEMINI_API_KEY from environment variables
client = genai.Client()

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data["message"]

    try:
        # Generate content using Gemini 2.5 Flash with custom system instructions
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=user_message,
            config=types.GenerateContentConfig(
                system_instruction="You are a helpful Travel Assistant. Answer only travel-related questions."
            )
        )
        reply = response.text
    except Exception as e:
        reply = f"⚠️ **Gemini API Error**: {str(e)}"

    return jsonify({
        "reply": reply
    })


if __name__ == "__main__":
    app.run(debug=True, port=5005)
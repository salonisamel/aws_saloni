
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return jsonify({
        "message": "Flask Backend is Running Successfully!"
    })

@app.route("/api")
def api():
    return jsonify({
        "status": "success",
        "message": "Hello from Flask Backend!",
        "application": "AWS Deployment Project"
    })

@app.route("/health")
def health():
    return jsonify({
        "status": "healthy",
        "service": "Flask Backend"
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

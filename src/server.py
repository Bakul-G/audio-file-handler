import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from scripts.integration import process

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
IMAGE_FOLDER = "image_uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(IMAGE_FOLDER, exist_ok=True)


# =========================
# Audio Upload API
# =========================
@app.route("/upload", methods=["POST"])
def upload_file():
    if "audio" not in request.files:
        return jsonify({"message": "No file provided"}), 400

    file = request.files["audio"]

    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    print(f"Audio saved at: {filepath}")

    result = process(filepath)

    return jsonify({
        "message": "Audio uploaded successfully",
        "result": result
    })


# =========================
# Image Upload API
# =========================
@app.route("/upload-image", methods=["POST"])
def upload_image():
    if "image" not in request.files:
        return jsonify({"message": "No image provided"}), 400

    file = request.files["image"]

    filepath = os.path.join(IMAGE_FOLDER, file.filename)
    file.save(filepath)

    print(f"Image saved at: {filepath}")

    return jsonify({"message": "Image uploaded successfully"})


# =========================
# Processing function
# =========================
def process_audio(path):
    size = os.path.getsize(path)

    return {
        "filename": os.path.basename(path),
        "size_kb": round(size / 1024, 2),
        "status": "processed"
    }


# =========================
# ALWAYS KEEP THIS LAST
# =========================
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)

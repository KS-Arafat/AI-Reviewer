from flask import Flask, request, jsonify
import psycopg
import os
from dotenv import load_dotenv
from flask_cors import CORS

from local_model import model_loader, model_predict


app = Flask(__name__)

load_dotenv()

cors_origins = os.getenv("CORS_ORIGINS", "").strip()
CORS(
    app,
    origins=[
        origin.strip()
        for origin in cors_origins.split(",")
        if origin.strip()
    ]
    if cors_origins
    else [],
)
app.config['CORS_HEADERS'] = 'Content-Type'

os.environ["FLASK_ENV"] = "production"
os.environ["FLASK_DEBUG"] = "0"
os.environ["TF_ENABLE_ONEDNN_OPTS"] = "0"

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL is required")

model, tokenizer = model_loader()


@app.route("/analyze", methods=["POST"])
def get_comments():
    try:
        payload = request.get_json(silent=True)
        pid = payload.get("PID") if payload else None
        if not isinstance(pid, int) or isinstance(pid, bool) or pid <= 0:
            return jsonify({"error": "A valid PID is required"}), 400

        with psycopg.connect(DATABASE_URL) as connection:
            with connection.cursor() as cursor:
                cursor.execute(
                    'SELECT "Feedback" FROM feedbacks WHERE "PID" = %s',
                    (pid,),
                )
                db_data = cursor.fetchall()
        if db_data:
            ml_data = model_predict(
                model=model,
                tokenizer=tokenizer,
                data=[feedback for (feedback,) in db_data],
            )
            return jsonify(ml_data), 200
        return jsonify({"pos": 0, "neg": 0}), 200

    except Exception:
        app.logger.exception("Sentiment analysis failed")
        return jsonify({"error": "Sentiment analysis failed"}), 500


if __name__ == "__main__":
    app.run()

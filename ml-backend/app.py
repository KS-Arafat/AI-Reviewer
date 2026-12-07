from flask import Flask, request, jsonify
from supabase import create_client, Client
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

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
if not SUPABASE_URL or not SUPABASE_KEY:
    raise RuntimeError("SUPABASE_URL and SUPABASE_KEY are required")
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

model = model_loader()


@app.route("/analyze", methods=["POST"])
def get_comments():
    try:
        payload = request.get_json(silent=True)
        pid = payload.get("PID") if payload else None
        if not isinstance(pid, int) or isinstance(pid, bool) or pid <= 0:
            return jsonify({"error": "A valid PID is required"}), 400

        res = supabase.table("feedbacks").select("Feedback").eq("PID", pid).execute()
        db_data = res.data
        if db_data:
            ml_data = model_predict(model=model, data=[x["Feedback"] for x in db_data])
            return jsonify(ml_data), 200
        return jsonify({"pos": 0, "neg": 0}), 200

    except Exception as e:
        app.logger.exception("Sentiment analysis failed")
        return jsonify({"error": "Sentiment analysis failed"}), 500


if __name__ == "__main__":
    app.run()

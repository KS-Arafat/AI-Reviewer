import json
from pathlib import Path

import numpy as np
from tensorflow.keras.models import Model, load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.preprocessing.text import Tokenizer, tokenizer_from_json

from text_processing import MAX_SEQUENCE_LENGTH, preprocess_text

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "sentiment_model.h5"
TOKENIZER_PATH = BASE_DIR / "sentiment_tokenizer.json"


def model_loader() -> tuple[Model, Tokenizer]:
    model = load_model(MODEL_PATH, compile=False)
    tokenizer_data = json.loads(TOKENIZER_PATH.read_text(encoding="utf-8"))
    tokenizer = tokenizer_from_json(tokenizer_data)
    return model, tokenizer


def model_predict(
    model: Model, tokenizer: Tokenizer, data: list[str]
) -> dict[str, int]:
    cleaned_data = [preprocess_text(feedback) for feedback in data]
    sequences = tokenizer.texts_to_sequences(cleaned_data)
    padded = pad_sequences(
        sequences,
        maxlen=MAX_SEQUENCE_LENGTH,
        dtype="int32",
        padding="post",
        truncating="post",
        value=0,
    )

    predictions = model.predict(padded, batch_size=32, verbose=0)
    classes = np.argmax(predictions, axis=1)
    return {
        "pos": int(np.count_nonzero(classes == 1)),
        "neg": int(np.count_nonzero(classes == 0)),
    }

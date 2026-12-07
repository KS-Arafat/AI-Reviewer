import argparse
from pathlib import Path

import numpy as np
import pandas as pd
import tensorflow as tf
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau
from tensorflow.keras.layers import Bidirectional, Dense, Dropout, Embedding, Input, LSTM
from tensorflow.keras.models import Sequential
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.preprocessing.text import Tokenizer

from text_processing import MAX_SEQUENCE_LENGTH, preprocess_text

BASE_DIR = Path(__file__).resolve().parent


def stratified_split(
    labels: np.ndarray, seed: int
) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    rng = np.random.default_rng(seed)
    train_indices: list[int] = []
    validation_indices: list[int] = []
    test_indices: list[int] = []

    for label in (0, 1):
        indices = np.flatnonzero(labels == label)
        if len(indices) < 3:
            raise ValueError("At least three examples per class are required")
        rng.shuffle(indices)

        test_size = max(1, round(len(indices) * 0.2))
        validation_size = max(1, round(len(indices) * 0.1))
        if test_size + validation_size >= len(indices):
            raise ValueError("Not enough examples for train, validation, and test sets")

        test_indices.extend(indices[:test_size])
        validation_indices.extend(indices[test_size : test_size + validation_size])
        train_indices.extend(indices[test_size + validation_size :])

    for split in (train_indices, validation_indices, test_indices):
        rng.shuffle(split)

    return (
        np.asarray(train_indices, dtype=np.int64),
        np.asarray(validation_indices, dtype=np.int64),
        np.asarray(test_indices, dtype=np.int64),
    )


def load_dataset(path: Path) -> tuple[list[str], np.ndarray]:
    frame = pd.read_json(path, lines=True)
    if "reviewText" not in frame or "overall" not in frame:
        raise ValueError("Dataset must include 'reviewText' and 'overall' columns")

    ratings = pd.to_numeric(frame["overall"], errors="coerce")
    valid = ratings.isin([1, 2, 4, 5]) & frame["reviewText"].notna()
    texts = frame.loc[valid, "reviewText"].astype(str).str.strip()
    labels = (ratings.loc[valid] > 3).astype(np.int32)
    nonempty = texts.str.len() > 0
    texts = texts.loc[nonempty].tolist()
    labels = labels.loc[nonempty].to_numpy(dtype=np.int32)

    if len(texts) == 0:
        raise ValueError("Dataset contains no usable labeled reviews")
    if set(np.unique(labels)) != {0, 1}:
        raise ValueError("Dataset must contain both positive and negative reviews")

    return [preprocess_text(text) for text in texts], labels


def build_model(vocabulary_size: int) -> Sequential:
    model = Sequential(
        [
            Input(shape=(MAX_SEQUENCE_LENGTH,), dtype="int32"),
            Embedding(input_dim=vocabulary_size, output_dim=300),
            Bidirectional(LSTM(512, return_sequences=True)),
            Dropout(0.5),
            Bidirectional(LSTM(256)),
            Dropout(0.5),
            Dense(2, activation="softmax"),
        ]
    )
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.0001),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )
    return model


def main() -> None:
    parser = argparse.ArgumentParser(description="Train the AI Reviewer sentiment model")
    parser.add_argument("dataset", type=Path, help="Amazon review JSONL dataset path")
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=BASE_DIR,
        help="Directory for the model and tokenizer artifacts",
    )
    parser.add_argument("--seed", type=int, default=42)
    args = parser.parse_args()

    tf.keras.utils.set_random_seed(args.seed)
    texts, labels = load_dataset(args.dataset)
    train_indices, validation_indices, test_indices = stratified_split(
        labels, args.seed
    )

    tokenizer = Tokenizer(oov_token="<OOV>")
    tokenizer.fit_on_texts([texts[index] for index in train_indices])

    def encode(indices: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        sequences = tokenizer.texts_to_sequences([texts[index] for index in indices])
        features = pad_sequences(
            sequences,
            maxlen=MAX_SEQUENCE_LENGTH,
            dtype="int32",
            padding="post",
            truncating="post",
            value=0,
        )
        return features, labels[indices]

    train_x, train_y = encode(train_indices)
    validation_x, validation_y = encode(validation_indices)
    test_x, test_y = encode(test_indices)

    class_counts = np.bincount(train_y, minlength=2)
    class_weights = {
        label: len(train_y) / (2 * count)
        for label, count in enumerate(class_counts)
    }

    model = build_model(len(tokenizer.word_index) + 1)
    model.fit(
        train_x,
        train_y,
        validation_data=(validation_x, validation_y),
        batch_size=32,
        epochs=20,
        class_weight=class_weights,
        callbacks=[
            EarlyStopping(monitor="val_loss", patience=3, restore_best_weights=True),
            ReduceLROnPlateau(
                monitor="val_loss", patience=2, factor=0.5, min_lr=1e-6
            ),
        ],
        shuffle=True,
    )

    probabilities = model.predict(test_x, batch_size=32, verbose=0)
    predictions = np.argmax(probabilities, axis=1)
    true_positive = int(np.sum((test_y == 1) & (predictions == 1)))
    false_positive = int(np.sum((test_y == 0) & (predictions == 1)))
    false_negative = int(np.sum((test_y == 1) & (predictions == 0)))
    precision = true_positive / max(true_positive + false_positive, 1)
    recall = true_positive / max(true_positive + false_negative, 1)
    f1 = 2 * precision * recall / max(precision + recall, 1e-12)
    accuracy = float(np.mean(predictions == test_y))

    args.output_dir.mkdir(parents=True, exist_ok=True)
    model.save(args.output_dir / "sentiment_model.h5")
    (args.output_dir / "sentiment_tokenizer.json").write_text(
        tokenizer.to_json(), encoding="utf-8"
    )

    print(f"Test accuracy: {accuracy:.4f}")
    print(f"Positive precision: {precision:.4f}")
    print(f"Positive recall: {recall:.4f}")
    print(f"Positive F1: {f1:.4f}")
    print(f"Saved model and tokenizer to {args.output_dir}")


if __name__ == "__main__":
    main()

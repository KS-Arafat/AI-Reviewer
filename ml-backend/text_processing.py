import string
from functools import lru_cache
from pathlib import Path

import contractions
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.tokenize import word_tokenize

MAX_SEQUENCE_LENGTH = 108
NEGATION_WORDS = {"no", "nor", "not"}
NLTK_DATA_DIR = Path(__file__).resolve().parent / "nltk_data"
nltk.data.path.insert(0, str(NLTK_DATA_DIR))
LEMMATIZER = WordNetLemmatizer()


@lru_cache(maxsize=1)
def _stop_words() -> set[str]:
    return set(stopwords.words("english")) - NEGATION_WORDS


def preprocess_text(text: str) -> str:
    text = contractions.fix(text).lower()
    text = "".join(char for char in text if char not in string.punctuation)
    words = word_tokenize(text)
    return " ".join(
        LEMMATIZER.lemmatize(word) for word in words if word not in _stop_words()
    )

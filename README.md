# AI Reviewer

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3-000000?logo=flask&logoColor=white)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.18-FF6F00?logo=tensorflow&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)
![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-C5F74F?logo=drizzle&logoColor=black)

AI Reviewer is a full-stack product feedback platform. It provides product listings, customer comments, Google authentication for administrators, and TensorFlow-based sentiment analysis through a Flask API.

## Homepage

![AI Reviewer homepage](public/homepage.png)

## Stack

- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS
- **Database:** PostgreSQL with Drizzle ORM
- **Authentication:** NextAuth.js with Google OAuth
- **ML service:** Flask, TensorFlow, NLTK, pandas, and NumPy
- **Package managers:** pnpm and pip

## Project Structure

```text
src/
├── app/            # Next.js pages and API routes
├── components/     # Reusable UI components
├── DAL/            # Server-side product operations
├── drizzle/        # Database schema
└── lib/            # Authentication and database configuration
ml-backend/
├── app.py          # Flask sentiment API
├── local_model.py  # TensorFlow model and text preprocessing
└── Requirements.txt
```

## Prerequisites

- Node.js 18 or newer
- pnpm
- Python 3.11 or 3.12
- PostgreSQL or a compatible hosted PostgreSQL database
- A Google OAuth application
- A trained TensorFlow model named `sentiment_model.h5`

## Local Setup

### 1. Install frontend dependencies

```bash
pnpm install
```

### 2. Configure the Next.js environment

Create `.env.local` in the project root:

```dotenv
DATABASE_URL=postgresql://user:password@host:5432/database
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-with-a-random-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
ALLOWED_ADMIN_EMAILS=admin@example.com
NEXT_PUBLIC_ML_API_URL=http://localhost:5000/analyze
```

For configuration-only checks where no database connection is needed, you can use this dummy URL:

```dotenv
DATABASE_URL=postgresql://test:test@127.0.0.1:5432/ai_reviewer_test
```

This value is only a placeholder; database operations such as `pnpm db:push` and pages that query PostgreSQL require a real, reachable database.

Generate `NEXTAUTH_SECRET` with:

```bash
openssl rand -base64 32
```

Configure Google OAuth with this callback URL:

```text
http://localhost:3000/api/auth/callback/google
```

### 3. Initialize the database

Drizzle loads `DATABASE_URL` from `.env.local`.

```bash
pnpm db:push
```

### 4. Install and configure the ML backend

#### Build the sentiment model

The reproducible trainer is `ml-backend/train_model.py`. It expects the Amazon Cell Phones and Accessories review dataset as JSON Lines:

```text
Cell_Phones_and_Accessories_5.json
```

Create a Python environment, install the ML dependencies, and download the NLTK resources used by the training and inference pipeline:

```bash
cd ml-backend
python -m venv .venv
source .venv/bin/activate
python -m pip install -r Requirements.txt
python -m nltk.downloader -d nltk_data wordnet stopwords punkt_tab
```

Train from the backend directory, substituting the path to your dataset:

```bash
python train_model.py /path/to/Cell_Phones_and_Accessories_5.json
```

Ratings 4–5 map to positive (`1`), ratings 1–2 to negative (`0`), and neutral 3-star reviews are excluded. The trainer uses seeded stratified train/validation/test splits, fits the tokenizer on training data only, preserves negation words, and reports accuracy, precision, recall, and F1. It writes both required inference artifacts to `ml-backend/`:

```text
ml-backend/sentiment_model.h5
ml-backend/sentiment_tokenizer.json
```

The older `sentiment-analysis/sentiment-analysis.ipynb` is exploratory; use the script above to create deployment artifacts.

Create `ml-backend/.env` with the **same PostgreSQL connection string** used by the Next.js app:

```dotenv
DATABASE_URL=postgresql://user:password@host:5432/database
CORS_ORIGINS=http://localhost:3000
```

Install dependencies and start Flask:

```bash
# Run from ml-backend/ (or cd there in a new terminal)
source .venv/bin/activate
python app.py
```

The ML API will run at `http://localhost:5000`.

### 5. Start Next.js

In a second terminal:

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Available Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Start the production build |
| `pnpm lint` | Run Next.js linting |
| `pnpm db:push` | Push the Drizzle schema to PostgreSQL |
| `pnpm db:check` | Check the database configuration |
| `pnpm db:gen` | Generate a migration |
| `pnpm db:mig` | Apply migrations |
| `pnpm db:studio` | Open Drizzle Studio |

## Deployment

### Frontend

Deploy the repository root to Vercel or another Next.js-compatible host.

Configure these production environment variables:

```dotenv
DATABASE_URL=postgresql://user:password@host:5432/database
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=replace-with-a-random-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
ALLOWED_ADMIN_EMAILS=admin@example.com
NEXT_PUBLIC_ML_API_URL=https://your-flask-api.example.com/analyze
```

Run `pnpm db:push` once against the production database, then add the Google OAuth callback:

```text
https://your-domain.com/api/auth/callback/google
```

Build command:

```bash
pnpm build
```

### ML API

Deploy `ml-backend/` as a separate Python or container service. The service must include:

- `app.py`
- `local_model.py`
- `text_processing.py`
- `train_model.py`
- `Requirements.txt`
- `sentiment_model.h5`
- `sentiment_tokenizer.json`

Install Python dependencies and download NLTK data during the service image/build setup:

```bash
python -m pip install -r Requirements.txt
python -m nltk.downloader -d nltk_data wordnet stopwords punkt_tab
```

Set these production variables. Use the same `DATABASE_URL` configured for the frontend:

```dotenv
DATABASE_URL=postgresql://user:password@host:5432/database
CORS_ORIGINS=https://your-domain.com
```

For multiple frontend domains, separate origins with commas:

```dotenv
CORS_ORIGINS=https://app.example.com,https://www.example.com
```

Start the production process with your platform's Python/Flask process configuration or a WSGI server such as Gunicorn. Keep `/analyze` reachable over HTTPS and restrict network access where possible.

## Security Notes

- Never commit `.env`, `.env.local`, or database credentials.
- Limit `ALLOWED_ADMIN_EMAILS` to trusted administrators.
- Use separate development and production database credentials.

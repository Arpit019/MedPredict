# MedPredict - Advanced Disease Prediction Platform

An AI-powered health analytics platform providing risk assessments for Diabetes, Heart Disease, and Parkinson's.

## 🚀 Features

- **AI-Driven Analysis**: Leverages machine learning models (Gradient Boosting, Random Forest, SVM) for health risk prediction.
- **Disease Coverage**:
  - **Diabetes**: Analysis based on glycemic levels and patient metrics.
  - **Heart Disease**: Cardiovascular risk assessment using multi-variate metrics.
  - **Parkinson's**: Voice bio-marker analysis for early detection.
- **Modern UI**: Built with React, Tailwind CSS, and Framer Motion for a fluid, responsive experience.
- **Glassmorphism Design**: Clean, modern aesthetic with high-contrast health reporting.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite, Wouter, Framer Motion, Shadcn UI
- **Backend**: Express, Node.js, Drizzle ORM
- **Database**: PostgreSQL (Neon/Local)
- **ML**: Python (Scikit-Learn, Pandas, NumPy, Joblib)

## 📦 Deployment

### GitHub Pages

The project includes a GitHub Actions workflow (`.github/workflows/static.yml`) for automated deployment to GitHub Pages.

1. Ensure the `dist/public` directory contains the built static assets.
2. Push changes to the `main` branch.
3. The Actions workflow will build and deploy the application.

## 🛠️ Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up environment variables (DATABASE_URL, etc.).
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Train ML models:
   ```bash
   python3 train_models.py
   ```

## 📄 License

MIT License

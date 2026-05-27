# Deployment Plan: Railway & Vercel

This deployment plan outlines the step-by-step instructions for deploying the **TasteFinder AI** unified React/FastAPI application to both **Railway** and **Vercel**.

---

## 1. Unified Architecture Advantages

Because the React frontend is bundled and served directly by the FastAPI backend (via mounting the `/static` folder and serving `index.html` at the root `/` path), the application is fully unified.
* **No CORS Issues**: The frontend runs on the exact same origin as the backend API.
* **Single Deployment Service**: Only one service needs to be hosted, built, and configured.

---

## 2. Preparing the Codebase for Deployment

To make deployment seamless, the following configuration files have been added/updated in the root directory:
1. [Dockerfile](file:///Users/arpitdayal/Desktop/Nextleap/Zomato-Suggestion/Dockerfile): Containerizes the app, installs Python dependencies, and runs `python src/data/ingest.py` *during the build step* to guarantee the dataset cache is present (ideal for Railway).
2. [vercel.json](file:///Users/arpitdayal/Desktop/Nextleap/Zomato-Suggestion/vercel.json): Configures the Vercel builder for Python serverless functions, routing all app traffic directly to the FastAPI app wrapper.
3. [.gitignore](file:///Users/arpitdayal/Desktop/Nextleap/Zomato-Suggestion/.gitignore): Updated to track `data/restaurants.csv` (since Vercel builds run serverless and do not support custom build steps for data generation easily, committing the cleaned 2.8MB dataset directly to Git is the most robust solution for Vercel).

Make sure you run `git add data/restaurants.csv` and commit the file before deploying to Vercel.

---

## 3. Deploying to Railway

Railway offers direct git integration and is highly responsive. The app is configured to build using the `Dockerfile`.

### Step-by-Step Instructions:
1. **Sign in to Railway**: Go to [railway.app](https://railway.app/) and log in.
2. **Create a New Project**:
   * Click **New Project** in the upper right.
   * Select **Deploy from GitHub repo**.
   * Authenticate with GitHub and select your `Zomato-Suggestion` repository.
3. **Configure Build Settings**:
   * Railway will automatically detect the [railway.json](file:///Users/arpitdayal/Desktop/Nextleap/Zomato-Suggestion/railway.json) configuration and default to build using the [Dockerfile](file:///Users/arpitdayal/Desktop/Nextleap/Zomato-Suggestion/Dockerfile).
4. **Add Environment Variables**:
   * Navigate to the **Variables** tab of the service.
   * Add the following key:
     * `GEMINI_API_KEY`: *[Your Google Gemini API Key]*
     * *Note: Railway automatically sets the `PORT` variable, which our Dockerfile uses to start the application.*
5. **Generate a Domain**:
   * Navigate to the **Settings** tab.
   * Under the **Networking** section, click **Generate Domain** (or set up a custom domain).
6. **Deploy**:
   * Railway will queue a build. You can watch the build logs run Python dependencies installation and the data ingestion script.
   * Once built, the service will start, and the web interface will be accessible via the generated Railway URL.

---

## 4. Deploying to Vercel

Vercel excels at serverless functions and frontend hosting. The app uses the `@vercel/python` runtime.

### Step-by-Step Instructions:
1. **Prepare Git**:
   * Ensure `data/restaurants.csv` is committed and pushed to your Github repository (required because Vercel doesn't run Docker or custom Python builders).
2. **Sign in to Vercel**: Go to [vercel.com](https://vercel.com/) and log in.
3. **Create a New Project**:
   * Click **Add New** -> **Project**.
   * Select your `Zomato-Suggestion` repository.
4. **Configure Project Settings**:
   * Vercel will automatically read the [vercel.json](file:///Users/arpitdayal/Desktop/Nextleap/Zomato-Suggestion/vercel.json) config.
   * Under the **Environment Variables** section, add:
     * Name: `GEMINI_API_KEY`
     * Value: *[Your Google Gemini API Key]*
5. **Deploy**:
   * Click **Deploy**. Vercel will install dependencies from `requirements.txt` and package the application.
6. **Access App**:
   * Once completed, Vercel will assign a `.vercel.app` domain. You can click it to open the TasteFinder interface.

---

## 5. Deployment Considerations & Troubleshooting

### 1. Cold-Starts on Vercel
* Vercel uses serverless functions, which scale down to zero when inactive. The first request after some idle time will experience a small cold-start delay (1-3 seconds) while the container loads the 2.8MB CSV into memory. Subsequent requests will execute instantly.
* To avoid cold starts entirely, Railway is the preferred hosting platform as it runs 24/7 container execution.

### 2. LLM Fallback Behavior
* If the `GEMINI_API_KEY` is not provided or fails to initialize, the application logs a warning and gracefully falls back to database-filtering mode. 
* The UI will display a yellow banner notifying the user that general popularity-based ranking is being used instead of AI ranking.

### 3. Service Verification
Once deployed, verify that the deployment is operating correctly by performing these checks:
1. **Health Check**: Visit `https://your-app-url.domain/health` to confirm the backend is up. It should return `{"status": "healthy"}`.
2. **Options Loading**: Visit `https://your-app-url.domain/api/options` to verify that the cached dataset was loaded successfully and returns lists of cities and cuisines.
3. **Form Check**: Load the root page `https://your-app-url.domain/` in your browser. Perform a query (e.g. choose "Indiranagar", "Medium" budget, "Italian" cuisine) and ensure recommendation cards display correctly.

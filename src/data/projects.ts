export const categories = [
  "All",
  "Data Engineering",
  "Data Analytics",
  "Machine Learning",
  "Numerical Methods",
  "AI & Automation",
] as const;
export type Category = Exclude<(typeof categories)[number], "All">;
export type Visual =
  | "warehouse"
  | "dashboard"
  | "workflow"
  | "security"
  | "health"
  | "cafes"
  | "fiscal"
  | "attrition"
  | "stocks"
  | "sentiment"
  | "poverty"
  | "calories"
  | "interpolation"
  | "airflow"
  | "simpleagent"
  | "formula1"
  | "geopolitics"
  | "payments";
export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  fullTitle?: string;
  overview?: string;
  predictedStandings?: { driver: string; constructor: string; points: number }[];
  contributors?: string[];
  category: Category;
  secondaryFocus: string;
  summary: string;
  problem: string;
  approach: string[];
  architecture: string[];
  outcome: string;
  limitations: string;
  technologies: string[];
  repositoryUrl: string;
  demoUrl?: string;
  image: Visual;
  featured: boolean;
  status: string;
  eyebrow: string;
  sourceReviewed: string;
  screenshot?: { url: string; alt: string };
}
// Curated public order also drives numbering, static routes, sitemap, and next-project links.
export const projects: Project[] = [
  {
    slug: "apache-airflow-etl-pipeline",
    title: "Apache Airflow ETL Pipeline",
    category: "Data Engineering",
    secondaryFocus: "Workflow Orchestration / Data Integration",
    eyebrow: "Three formats, one analytical table",
    summary: "A data engineering project orchestrating toll transaction ETL workflows using Apache Airflow, integrating multi-format extraction, data quality validation, and SQLite-based analytical storage.",
    problem: "Vehicle, toll plaza, and payment details are spread across CSV, TSV, and fixed-width files. These records need to match correctly before they can form a reliable table for SQL analysis.",
    approach: [
      "Orchestrate nine processing tasks with an Apache Airflow DAG and three parallel extraction branches.",
      "Check shared transaction details and row counts before combining the three source files by row position.",
      "Standardize vehicle types and reject duplicate IDs, missing fields, invalid dates, and invalid numeric values.",
      "Replace records transactionally in SQLite, then analyze them with SQL; test repeat runs and rejection of incorrect data using Bash/Python tests.",
      "Configure daily scheduling, one retry after five minutes, one active run, and no historical catchup; configure GitHub Actions tests and syntax checks."
    ],
    architecture: ["Unpack source archive", "CSV / TSV / fixed-width extraction", "Validate matching rows", "Combine nine fields", "Transform vehicle types", "Validate final records", "Transactional SQLite load", "SQL analysis"],
    outcome: "The README documents two separate checks: a local Bash/Python run loaded 10,000 course-dataset records, while a live local Airflow run completed all nine tasks with three generated sample transactions. Automated tests cover successful and repeat runs, mismatched rows, and incorrect transformations.",
    limitations: "A local learning project adapted from an IBM Skills Network lab. The 10,000-record dataset was tested with the local runner, not through Airflow. Daily scheduling reprocesses an existing archive; it does not collect new daily files or implement incremental CDC. Processing uses local files on one machine, not a distributed or production cloud platform. Hosted GitHub Actions execution has not yet been verified in the README.",
    technologies: ["Apache Airflow", "Python", "Bash", "SQLite", "SQL", "GitHub Actions"],
    repositoryUrl: "https://github.com/Farscent/apache-airflow-etl-pipeline",
    image: "airflow", featured: true, status: "Local learning project", sourceReviewed: "2026-11-26"
  },
  {
    slug: "simpleagent",
    title: "SimpleAgent",
    subtitle: "The Daily Dish — Rule-Based Multi-Agent Assistant",
    category: "AI & Automation",
    secondaryFocus: "Natural Language Processing / Multi-Agent Systems",
    eyebrow: "One conversation, specialized sources",
    summary: "A rule-based multi-agent assistant combining natural-language routing, document retrieval, weather API integration, and session memory in an interactive Streamlit application.",
    problem: "How can understandable Python rules route natural-language questions to specialized weather and restaurant components, retrieve relevant information, and retain useful context for follow-up questions?",
    approach: [
      "Normalize queries and apply rule-based routing to specialized weather and restaurant agents, with clarification for unsupported or ambiguous questions.",
      "Retrieve current weather through OpenWeather using Requests, with HTTPS, timeouts, API error handling, and city selection from questions.",
      "Extract restaurant FAQ question-and-answer pairs from PDF text with PyMuPDF, then rank matches using Scikit-learn TF-IDF vectorization and cosine similarity.",
      "Keep limited session-based conversational memory for context-aware follow-up questions, including the last successful weather city.",
      "Present conversations, suggested questions, weather metrics, and optional retrieval explanations in Streamlit; test routing, retrieval, memory, API behavior, and interface interactions with Pytest."
    ],
    architecture: ["Streamlit conversation interface", "Query normalization", "Rule-based router", "Weather agent / OpenWeather API", "Restaurant agent / PDF FAQ / TF-IDF + cosine similarity", "Temporary session memory"],
    outcome: "The repository documents 72 passing local tests covering weather responses and failures, PDF parsing, retrieval, routing, memory, and Streamlit interactions. All 13 code cells in the enhanced notebook executed successfully. The retrieval evaluation uses a small synthetic dataset, not a validated real-restaurant benchmark.",
    limitations: "A learning project extended from an IBM lab. It uses Python rules and document retrieval, not ChatGPT, Gemini, other LLMs, LangChain, CrewAI, or autonomous generative agents. TF-IDF can miss unfamiliar wording; cosine similarity is word overlap, not a correctness probability. Memory is temporary within the active session. Weather requires an API key, and FAQ retrieval requires an authorized text-based PDF. It cannot make reservations or check table availability. There is no verified public deployment URL; real API, actual-document retrieval, and desktop/mobile validation remain further work in the repository.",
    technologies: ["Python", "Streamlit", "Scikit-learn", "TF-IDF", "Cosine Similarity", "PyMuPDF", "Requests", "Pytest"],
    repositoryUrl: "https://github.com/Farscent/SimpleAgent",
    image: "simpleagent",
    featured: true,
    status: "Rule-based assistant · Local learning project",
    sourceReviewed: "2026-11-29"
  },
  {
    slug: "f1-2027-wdc-prediction",
    title: "F1 2027 WDC Prediction",
    fullTitle: "Formula 1 — 2027 World Drivers' Championship Prediction",
    category: "Machine Learning",
    secondaryFocus: "Sports Analytics / Predictive Modeling",
    eyebrow: "The science of speed",
    summary: "A motorsport data science project using historical Formula 1 race results, driver performance, and constructor competitiveness to predict the 2027 World Drivers' Championship standings through Ridge regression.",
    overview: "This exploratory project brings together my interest in Formula 1 and data science. The dataset contains 3,964 driver-race records across 196 Grands Prix from nine seasons (2018–2026), collected through the Jolpica F1 API. Race results support exploratory analysis of driver performance, starting and finishing positions, consistency, and constructor competitiveness.",
    problem: "How much can previous-season driver and constructor performance tell us about championship points in the following season?",
    approach: [
      "Collect paginated Grand Prix results through the Jolpica F1 API, validate unique driver-race records, and assemble the historical dataset.",
      "Explore starting and finishing positions, driver and constructor performance, and relationships between race results.",
      "Engineer season-level averages, win and podium rates, finishing-position consistency, and participation rates. Shift historical features to the previous season for forward-looking predictions.",
      "The saved Ridge regression pipeline uses eight features: prior driver average points, average grid, finishing-position standard deviation, participation rate, prior constructor average points and grid, and two missing-history indicators. It applies median imputation and standard scaling before Ridge regression.",
      "Estimate points per race weekend for the assumed 2027 driver lineup, clip negative estimates to zero, multiply by 24 assumed weekends, and rank the 22 drivers."
    ],
    architecture: ["Historical race results", "Data cleaning", "Exploratory analysis", "Season-level feature engineering", "Ridge regression", "Predicted championship standings"],
    outcome: "The saved model ranks Kimi Antonelli first in its exploratory 2027 championship forecast. The predicted standings assume 24 race weekends and the constructor assignments in the saved CSV.",
    limitations: "Car development, regulation changes, driver transfers, mechanical reliability, race incidents, and changing sprint schedules can substantially alter championship outcomes. The regression estimates do not enforce a shared championship points budget or represent championship-winning probabilities. The notebook's 2026 evaluation missed the actual champion, illustrating the uncertainty of historical-performance forecasts. This is a static, exploratory learning experiment.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Ridge Regression", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook", "Jolpica F1 API", "Joblib"],
    repositoryUrl: "https://github.com/Farscent/f1-2027-wdc-prediction",
    image: "formula1",
    featured: true,
    status: "Exploratory motorsport study",
    sourceReviewed: "2026-12-31",
    predictedStandings: [
      {"driver": "Kimi Antonelli", "constructor": "Mercedes", "points": 376.84},
      {"driver": "George Russell", "constructor": "Mercedes", "points": 309.33},
      {"driver": "Max Verstappen", "constructor": "Red Bull", "points": 275.14},
      {"driver": "Lewis Hamilton", "constructor": "Ferrari", "points": 273.33},
      {"driver": "Charles Leclerc", "constructor": "Ferrari", "points": 259.94},
      {"driver": "Lando Norris", "constructor": "McLaren", "points": 255.82},
      {"driver": "Oscar Piastri", "constructor": "McLaren", "points": 224.14},
      {"driver": "Isack Hadjar", "constructor": "Red Bull", "points": 197.88},
      {"driver": "Liam Lawson", "constructor": "RB", "points": 97.99},
      {"driver": "Pierre Gasly", "constructor": "Alpine", "points": 76.18},
      {"driver": "Arvid Lindblad", "constructor": "RB", "points": 74.21},
      {"driver": "Franco Colapinto", "constructor": "Alpine", "points": 63.73},
      {"driver": "Nico Hülkenberg", "constructor": "Audi", "points": 42.34},
      {"driver": "Gabriel Bortoleto", "constructor": "Audi", "points": 40.51},
      {"driver": "Oliver Bearman", "constructor": "Haas", "points": 24.43},
      {"driver": "Carlos Sainz", "constructor": "Williams", "points": 9.59},
      {"driver": "Alexander Albon", "constructor": "Williams", "points": 5.81},
      {"driver": "Lance Stroll", "constructor": "Aston Martin", "points": 0.0},
      {"driver": "Fernando Alonso", "constructor": "Aston Martin", "points": 0.0},
      {"driver": "Rafael Câmara", "constructor": "Haas", "points": 0.0},
      {"driver": "Sergio Pérez", "constructor": "Cadillac", "points": 0.0},
      {"driver": "Valtteri Bottas", "constructor": "Cadillac", "points": 0.0},
    ],
  },
  {
    "slug": "regional-fiscal-analytics",
    "title": "TECHFEST 2025 — Regional Fiscal Analytics",
    "category": "Data Analytics",
    "eyebrow": "Evidence for a nuanced policy conversation",
    "summary": "A First Place team study at TECHFEST 2025 examining regional fiscal transfers and human development across Indonesian provinces.",
    "problem": "How do regional transfer realization, population, poverty, and economic conditions relate to differences in human development across provinces?",
    "approach": [
      "Clean numeric formats and impute missing values by island group.",
      "Engineer realization ratios, island groups, and transfer-per-capita features.",
      "Explore provincial comparisons, outliers, and geographic distributions.",
      "Apply Pearson correlation, PCA, and K-Means to interpret regional profiles and discuss policy recommendations."
    ],
    "architecture": [
      "2023 provincial dataset",
      "Cleaning + imputation",
      "Fiscal indicators",
      "Correlation + PCA",
      "K-Means profiles",
      "Policy interpretation"
    ],
    "outcome": "Team BebasAja won First Place in the TECHFEST 2025 Data Analytics Competition. The notebook found a weak, statistically non-significant association between realized transfers and HDI (r ≈ 0.23, p = 0.1578).",
    "limitations": "Exploratory associations across 38 provinces in a single year, including imputed values. Correlations do not establish a causal effect of fiscal transfers on human development.",
    "technologies": [
      "Python",
      "Pandas",
      "Statistical Analysis",
      "PCA",
      "K-Means"
    ],
    "repositoryUrl": "https://github.com/Farscent/Data-Analysis-Techfest2025",
    "image": "fiscal",
    "featured": true,
    "status": "Competition · First Place",
    "sourceReviewed": "2026-11-19",
    "secondaryFocus": "Data Science & Public Policy"
  },
  {
    "slug": "maternal-health-risk",
    "title": "Maternal Health Risk Prediction",
    "category": "Machine Learning",
    "eyebrow": "Interpretable models. Thoughtful decisions.",
    "summary": "An academic decision-support study in R exploring interpretable maternal health risk screening with Logistic Regression and CART.",
    "problem": "Resource-limited healthcare settings need ways to prioritize patients for review using routinely collected maternal health indicators.",
    "approach": [
      "Clean maternal-health records and inspect missing, duplicate, and physiologically implausible values.",
      "Explore clinical indicators, correlations, and multicollinearity.",
      "Compare logistic regression and a pruned CART decision tree on a stratified 70/30 split.",
      "Examine recall and precision trade-offs at different logistic-regression thresholds."
    ],
    "architecture": [
      "Maternal-health records",
      "R data preparation",
      "Exploratory analysis",
      "Logistic regression / CART",
      "Threshold evaluation",
      "Risk-screening interpretation"
    ],
    "outcome": "The documented experiment retained 1,169 records after cleaning. Lowering the logistic-regression threshold increased high-risk recall, while CART provided a more balanced set of reported classification metrics.",
    "limitations": "Academic decision-support study, not a clinically validated diagnostic application. Dataset results do not establish clinical safety, external validity, or readiness for patient care. It does not replace professional medical judgment.",
    "technologies": [
      "R",
      "Logistic Regression",
      "CART",
      "Statistical Analysis",
      "data.table",
      "ggplot2",
      "rpart"
    ],
    "repositoryUrl": "https://github.com/Farscent/Maternal-Health-Risk-Prediction-for-Early-Pregnancy-Risk-Screening",
    "image": "health",
    "featured": true,
    "status": "NTU GEM Trailblazer 2026 · Team study",
    "sourceReviewed": "2026-11-19",
    "secondaryFocus": "Applied Data Science"
  },
  {
    "slug": "employee-attrition",
    "title": "Employee Attrition Prediction",
    "category": "Machine Learning",
    "eyebrow": "Beyond accuracy, toward useful evaluation",
    "summary": "An academic predictive modeling project exploring employee attrition through feature engineering, classification pipelines, and rigorous model evaluation.",
    "problem": "Can classification models identify attrition cases more usefully than a majority-class baseline on a small, course-modified HR dataset?",
    "approach": [
      "Explore development-data distributions and class balance, then engineer ratio and interaction features.",
      "Use year-labelled development and holdout sets with no shared employee IDs; keep imputation, scaling, and encoding inside preprocessing pipelines and validation folds.",
      "Compare a dummy baseline, Logistic Regression, Random Forest, and XGBoost on five stratified folds, selecting by Average Precision with ROC-AUC and F1 as supporting metrics.",
      "Tune the classification threshold on out-of-fold development predictions, then evaluate the unchanged model and threshold on the holdout and interpret permutation importance."
    ],
    "architecture": [
      "Course-modified HR data",
      "Disjoint-ID split",
      "Preprocessing pipeline",
      "Cross-validation",
      "Threshold selection",
      "Holdout + interpretation"
    ],
    "outcome": "The selected XGBoost model achieved 0.5791 holdout average precision. At the development-selected 0.30 threshold, it identified 22 of 50 attrition cases while missing 28 and incorrectly flagging 13 non-attrition cases.",
    "limitations": "A teaching case, not verified current IBM workforce data. Scores are not calibrated; prediction horizon, fairness, and intervention costs need further validation. Feature importance is not causal evidence. The supplied year labels do not establish prospective evaluation, and earlier analysis of the dataset means this is not independent external validation.",
    "technologies": [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Pandas"
    ],
    "repositoryUrl": "https://github.com/Farscent/IBM-Employee-Attrition-Prediction",
    "image": "attrition",
    "featured": true,
    "status": "GCI Global 2025 · Student project",
    "sourceReviewed": "2026-11-19",
    "secondaryFocus": "Predictive Analytics"
  },
  {
    "slug": "productive-study-cafes",
    "title": "Study Café Classification & Clustering",
    "category": "Machine Learning",
    "eyebrow": "A local question, a data-driven approach",
    "summary": "A machine learning study analyzing café reviews and characteristics to identify and map study-friendly café profiles in Yogyakarta.",
    "problem": "Star ratings do not capture everything that makes a café productive. Comfort, facilities, and crowd patterns provide additional context for choosing a study space.",
    "approach": [
      "Normalize keyword-based study, facility, and comfort signals by each café’s review count.",
      "Combine these with ratings and crowd data, then standardize six modeling features.",
      "Evaluate K-Means solutions and select four interpretable café profiles.",
      "Train k-NN to approximate the cluster-derived categories and map the results with Folium."
    ],
    "architecture": [
      "Google Reviews + metadata",
      "Keyword feature engineering",
      "Standardization",
      "K-Means profiles",
      "k-NN classification",
      "Folium map"
    ],
    "outcome": "The project creates four interpretable segments from 2,241 reviews and 196 café profiles, along with geographic visualizations and ranked study recommendations.",
    "limitations": "k-NN predicts cluster-derived recommendation labels, not independently collected ground truth. Its scores describe reproduction of those labels; recommendations have not been independently validated against actual user preferences. Fold-local preprocessing is future work.",
    "technologies": [
      "Python",
      "Pandas",
      "Scikit-learn",
      "K-Means",
      "k-NN",
      "Folium"
    ],
    "repositoryUrl": "https://github.com/Farscent/Classifying-and-Clustering-Productive-Study-Cafes-in-Yogyakarta",
    "image": "cafes",
    "featured": false,
    "status": "Data science study",
    "sourceReviewed": "2026-11-19",
    "secondaryFocus": "Clustering & Recommendation Analysis"
  },
  {
    "slug": "nexahub-marketing",
    "title": "NexaHub Marketing Performance Dashboard",
    "category": "Data Engineering",
    "eyebrow": "A clearer view of acquisition",
    "summary": "A business intelligence project connecting marketing lead data with advertising spend through BigQuery analytical models and interactive Looker Studio reporting.",
    "problem": "Lead acquisition and monthly advertising spend need consistent definitions and a shared reporting grain to compare channel efficiency without misleading cost-per-lead calculations.",
    "approach": [
      "Prepare and validate lead and spend inputs in Google Sheets before manual BigQuery imports.",
      "Aggregate both inputs to month and channel before a FULL OUTER JOIN, preserving unmatched records.",
      "Define paid CPL from summed spend and paid leads, retaining missing spend as NULL.",
      "Build channel filters and complete-month reporting in Looker Studio and manually reconcile totals."
    ],
    "architecture": [
      "Google Sheets",
      "Preparation + manual import",
      "BigQuery source tables",
      "SQL analytical views",
      "Looker Studio"
    ],
    "outcome": "For the documented March–May 2026 sample, the report reconciles 30 leads, 14 paid-channel leads, and $7,900 in spend. Paid CPL is $564.29. Google Ads had lower CPL than LinkedIn in this small sample; lead quality requires further analysis.",
    "limitations": "The full source register is not committed. Findings are descriptive, not measured business impact. Imports and reconciliation are manual; monthly spend does not support accurate partial-month CPL.",
    "technologies": [
      "Google Sheets",
      "BigQuery",
      "SQL",
      "Looker Studio"
    ],
    "repositoryUrl": "https://github.com/Farscent/NexaHub-Marketing-Performance-Dashboard",
    "demoUrl": "https://datastudio.google.com/reporting/75eefa77-a75c-403f-9579-2e3bc702f48b",
    "image": "dashboard",
    "featured": false,
    "status": "Business intelligence project",
    "sourceReviewed": "2026-11-19",
    "screenshot": {
      "url": "/images/projects/nexahub.png",
      "alt": "NexaHub Looker Studio marketing performance dashboard from the project README"
    },
    "secondaryFocus": "Business Intelligence"
  },
  {
    slug: "stockscope",
    title: "StockScope — Stock Market Analytics",
    category: "Data Analytics",
    secondaryFocus: "Financial Analytics / Business Intelligence",
    eyebrow: "Market movements, in business context",
    summary: "An interactive financial analytics platform exploring stock performance, market indicators, and company revenue through a reproducible Python pipeline.",
    problem: "Daily stock prices and quarterly revenue have different frequencies and meanings. Comparing Tesla and GameStop requires validated dates, explicit price adjustments, and consistent revenue units.",
    approach: [
      "Collect adjusted historical prices through yfinance; validate, sort, and deduplicate observations while preserving missing volume.",
      "Calculate daily returns, complete-window 20/50-session moving averages, and trading-volume summaries.",
      "Analyze reported quarterly revenue in USD millions independently of the price window and compare stocks on shared trading dates.",
      "Share modular data, preprocessing, analytics, and Plotly functions between a research notebook and a five-view Streamlit dashboard, with mocked-provider tests."
    ],
    architecture: ["Yahoo Finance / yfinance", "Validation + preprocessing", "Pure analytics functions", "Plotly visualizations", "Streamlit + research notebook", "Automated tests"],
    outcome: "Delivers interactive price, volume, revenue, and comparative performance views, plus data exploration and CSV downloads. Tesla (TSLA) and GameStop (GME) are the primary research examples; findings depend on the selected window and provider coverage.",
    limitations: "Provider data may be delayed, revised, or unavailable. Prices and revenue are descriptive series with different reporting frequencies; their comparison establishes no causal relationship. This is not a forecasting or trading recommendation system. Tests use synthetic inputs and mocked providers.",
    technologies: ["Python", "Pandas", "NumPy", "yfinance", "Plotly", "Streamlit", "pytest"],
    repositoryUrl: "https://github.com/Farscent/Stock-Scope",
    demoUrl: "https://stock-scope-dashboard.streamlit.app",
    image: "stocks",
    featured: false,
    status: "Independent financial analytics project",
    sourceReviewed: "2026-11-23"
  },
  {
    slug: "gamadata-tni-sentiment",
    title: "Gamadata 1 — TNI Law Sentiment Analysis",
    category: "Data Analytics",
    secondaryFocus: "Natural Language Processing / Social Research",
    eyebrow: "Reading patterns in public discourse",
    summary: "A social media sentiment analysis project examining public discourse surrounding Indonesia's 2025 TNI Law revision through NLP and data visualization.",
    problem: "How do collected Twitter posts express sentiment toward the 2025 TNI Law revision, and which words recur within the resulting sentiment categories?",
    approach: [
      "Collect Twitter posts using topic-specific keyword queries, then remove duplicates and clean mentions, punctuation, and noisy text.",
      "Tokenize Indonesian text, remove Sastrawi stopwords, normalize slang, and apply Gemini-assisted text normalization.",
      "Prompt Gemini 2.0 Flash to label sentiment specifically toward the proposed law, using positive, neutral, and negative categories.",
      "Explore category counts, keyword frequencies, and word clouds with Pandas, Matplotlib, and Seaborn."
    ],
    architecture: ["Keyword-based Twitter collection", "Cleaning + deduplication", "Indonesian text processing", "Gemini-assisted labeling", "Keyword analysis", "Sentiment visualizations"],
    outcome: "The README reports analysis of 4,472 collected tweets. The research delivers sentiment summaries and recurring-keyword visualizations as part of the Data Research Division of BEM KM UGM's Gamadata initiative.",
    limitations: "These are patterns in a keyword-selected Twitter dataset, not representative estimates of Indonesian public opinion. LLM-generated labels have no documented independent validation metrics and may misread context or sarcasm. The batching code can pad missing responses with neutral labels, potentially affecting category counts.",
    technologies: ["Python", "Pandas", "Sastrawi", "NLTK", "Gemini API", "Matplotlib", "Seaborn", "WordCloud"],
    repositoryUrl: "https://github.com/Farscent/Gamadata-1-Sentiment-Analysis",
    image: "sentiment",
    featured: false,
    status: "BEM KM UGM · Data Research Division",
    sourceReviewed: "2026-11-23"
  },
  {
    slug: "gamadata-poverty-forecasting",
    title: "Gamadata 2 — Poverty Line Forecasting",
    category: "Data Analytics",
    secondaryFocus: "Socioeconomic Forecasting / Data Science",
    eyebrow: "Historical statistics, future questions",
    summary: "A socioeconomic forecasting study analyzing Indonesia's poverty-line trends using historical government statistics and data-driven modeling.",
    problem: "How can historical BPS poverty-line statistics and socioeconomic indicators support an exploratory view of future poverty-line trends across Indonesia?",
    approach: [
      "Collect and standardize BPS poverty-line data and supporting socioeconomic series, including wages, unemployment, and regional economic indicators.",
      "Align regional and year identifiers, inspect missingness, and prepare features for exploratory analysis and modeling.",
      "Build provincial forecasts with auto-ARIMA, Linear Regression, and Prophet; investigate an explicitly unfinished XGBoost experiment with lag and rolling-mean socioeconomic features.",
      "Visualize provincial projections and their unweighted mean in a separate national-summary notebook, keeping projections distinct from observations."
    ],
    architecture: ["BPS historical statistics", "Regional data preparation", "Socioeconomic indicators", "Exploratory analysis", "Predictive modeling", "Provincial + summary visualizations"],
    outcome: "Developed under the Data Research Division of BEM KM UGM. The README frames a 2025–2030 forecasting study; the national-summary notebook visualizes supplied provincial projections for 2025–2029 and calculates their unweighted mean.",
    limitations: "Project projections are research estimates, not observed outcomes or official BPS forecasts. The poverty line is a monetary threshold, not the poverty rate. An unweighted mean of provincial projections does not reproduce an official national statistic. The notebook marks its multivariate XGBoost experiment as unfinished; no validated final-model selection or accuracy score is claimed here. Missing data and future socioeconomic changes limit interpretation.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "pmdarima", "Prophet", "XGBoost"],
    repositoryUrl: "https://github.com/Farscent/Gamadata-2-Forecasting-Poverty-Rate",
    image: "poverty",
    featured: false,
    status: "BEM KM UGM · Data Research Division",
    sourceReviewed: "2026-11-23"
  },
  {
    slug: "calorie-expenditure-prediction",
    title: "Calorie Expenditure Prediction",
    category: "Machine Learning",
    secondaryFocus: "Regression / Predictive Modeling",
    eyebrow: "From exercise measurements to model evaluation",
    summary: "An end-to-end machine learning regression project predicting exercise-related calorie expenditure using XGBoost and hyperparameter optimization.",
    problem: "Can physiological characteristics and exercise measurements estimate calorie expenditure within an academic regression dataset?",
    approach: [
      "Follow CRISP-DM to define the objective and explore demographic, physiological, and exercise features across 9,000 labeled observations documented in the README.",
      "Prepare features using IQR-based outlier capping and categorical encoding, then create an 80/20 training-validation split.",
      "Compare Linear Regression, Random Forest Regressor, and XGBoost Regressor; configure Optuna to minimize validation RMSE across 1,000 trials.",
      "Report regression evaluation with MAE, MSE, R², and five-fold cross-validation; generate predictions for the supplied unlabeled exercise records."
    ],
    architecture: ["Exercise + physiological data", "EDA + preprocessing", "Regression comparison", "Optuna optimization", "Validation + cross-validation", "Dataset predictions"],
    outcome: "Best Project — OmahTI Learning Center, Data Science & AI Track. The saved tuned-model notebook output reports MAE 0.9518, MSE 2.0415, and R² 0.9995 on its validation split. These are academic dataset results, not externally validated performance.",
    limitations: "Optuna repeatedly evaluates the same validation split, so its final scores are not an untouched test estimate. Preprocessing occurs before the split, and the saved optimization output does not document completion of all 1,000 configured trials. External validation remains necessary. This academic model is not clinically validated or suitable for medical decision-making.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "Optuna"],
    repositoryUrl: "https://github.com/Farscent/Calorie-Expenditure-Prediction",
    image: "calories",
    featured: false,
    status: "Best Project · OmahTI Learning Center, Data Science & AI Track",
    sourceReviewed: "2026-11-23"
  },
  {
    slug: "image-restoration-interpolation",
    title: "Image Restoration via Numerical Interpolation",
    category: "Numerical Methods",
    secondaryFocus: "Image Processing / Numerical Analysis",
    eyebrow: "Reconstructing the missing picture",
    summary: "A numerical computing project exploring image restoration through linear and quadratic interpolation to reconstruct pixels affected by salt-and-pepper noise.",
    problem: "Salt-and-pepper noise introduces extreme pixel intensities. Treating these outliers as missing points offers a practical way to explore an image as a discrete two-dimensional intensity function.",
    approach: [
      "Simulate configurable salt-and-pepper noise in grayscale images.",
      "Apply Newton linear interpolation using the nearest horizontal neighbors.",
      "Use three points and divided differences to construct quadratic approximations horizontally and vertically.",
      "Average the two quadratic approximations and evaluate reconstruction with Mean Squared Error (MSE)."
    ],
    architecture: ["Grayscale image", "Salt-and-pepper noise", "Neighboring clean pixels", "Linear / quadratic interpolation", "Bidirectional quadratic averaging", "MSE evaluation"],
    outcome: "The README demonstrates image reconstruction and compares the noisy, linear-restored, and averaged quadratic-restored examples using MSE.",
    limitations: "This is a numerical analysis demonstration. The README's approximate MSE values describe its demonstrated example, not general performance across images, noise levels, or other restoration methods. The portfolio artwork is conceptual and does not depict experimental output.",
    technologies: ["Python", "NumPy", "OpenCV", "Matplotlib"],
    repositoryUrl: "https://github.com/Farscent/Image-Noise-Removal-Using-Linear-and-Quadratic-Interpolation",
    image: "interpolation", featured: false, status: "Numerical computing study", sourceReviewed: "2026-11-26"
  },
  {
    "slug": "travel-booking-analytics",
    "title": "Travel Booking Data Warehouse",
    "category": "Data Engineering",
    "eyebrow": "From raw events to reliable answers",
    "summary": "An end-to-end data warehousing project transforming synthetic travel-booking data into reliable analytical models and an interactive BI dashboard.",
    "problem": "Duplicate events, late booking updates, and invalid records make consistent booking and cancellation reporting difficult. A fictional travel platform provides a practical setting for designing reliable analytics.",
    "approach": [
      "Define one latest-valid booking per fact row and explicit metric contracts.",
      "Load synthetic CSV batches with Python, then validate and transform inside SQLite using SQL.",
      "Model customer history with SCD Type 2, route updates with Type 1, and booking facts in a star schema.",
      "Quarantine invalid records, support safe retries and late-dependency repair, and surface quality checks in Streamlit."
    ],
    "architecture": [
      "Synthetic CSV batches",
      "Python ingestion",
      "Raw event history",
      "SQL validation + quarantine",
      "Star schema + KPI views",
      "Streamlit / Plotly"
    ],
    "outcome": "The documented deterministic run produces 3,400 unique bookings from 3,563 raw booking versions, with three quarantined versions. The repository includes 33 automated tests and a dashboard with business filters and pipeline monitoring.",
    "limitations": "All data is synthetic. Booking value is not recognized revenue. SQLite is a local warehouse simulator; this project does not implement production CDC, distributed processing, or enterprise access controls.",
    "technologies": [
      "Python",
      "SQL",
      "SQLite",
      "Streamlit",
      "Plotly"
    ],
    "repositoryUrl": "https://github.com/Farscent/Travel-Booking-Data-Warehouse",
    "demoUrl": "https://travel-booking-datawarehouse.streamlit.app",
    "image": "warehouse",
    "featured": false,
    "status": "Independent project · Synthetic data",
    "sourceReviewed": "2026-11-19",
    "secondaryFocus": "Data Warehousing & Business Intelligence"
  },
  {
    slug: "geopolitical-news-usd-idr",
    title: "Geopolitical News & USD/IDR Prediction",
    category: "Machine Learning",
    secondaryFocus: "Natural Language Processing / Financial Forecasting",
    eyebrow: "Testing the predictive value of geopolitical headlines",
    summary: "A collaborative NLP research project investigating whether geopolitical news headlines improve next-day USD/IDR exchange-rate direction forecasts using conventional text features, topic modeling, and FinBERT embeddings. The reported improvement was statistically inconclusive.",
    problem: "Does geopolitical news add predictive information beyond recent exchange-rate history for the next JISDOR trading day?",
    approach: [
      "Collect CNBC historical headlines, clean and filter six geopolitical categories, then align publication timestamps to Bank Indonesia JISDOR observations using a configurable 15:00 WIB cutoff.",
      "Extract keyword counts, financial sentiment and TF-IDF features with SVD dimensionality reduction.",
      "Compare six LDA topics and frozen FinBERT embeddings reduced from 768 dimensions to 16 daily PCA components.",
      "Use early feature fusion with price indicators and regularized logistic regression. Split chronologically into 825 training, 176 validation and 178 test days, purging one day at each boundary.",
      "Compare baselines and ablations with accuracy, macro-F1, MCC, paired significance tests and error analysis."
    ],
    architecture: ["CNBC headlines + JISDOR rates", "Timestamp alignment", "Text features / LDA / FinBERT", "Training-window dimensionality reduction", "Early fusion + logistic regression", "Held-out evaluation"],
    outcome: "Team Kopi MVR aligned 10,997 geopolitical headlines with 1,202 JISDOR observations. Across 178 held-out trading days, price-only accuracy was 54.5%, price + FinBERT was 57.3%, and the majority-class baseline was 57.9%. The 2.8 percentage-point difference had McNemar p = 0.499 (Holm-adjusted p = 1.00). The evidence did not support a reliable forecasting advantage.",
    limitations: "The test sample is small, topics change over time, and headline-only CNBC coverage includes limited Indonesia-specific news. Large market moves were particularly difficult to predict. This is an academic forecasting experiment, with no demonstrated trading profitability.",
    technologies: ["Python", "Scikit-learn", "FinBERT", "TF-IDF / SVD", "LDA", "PCA", "PyTorch", "Statistical testing"],
    repositoryUrl: "https://github.com/Ricadamm/NLP-Project_Event-Prediction-Analyzing-Impact-on-Dollar-Exchange-Rates/tree/main",
    contributors: ["Farhan Adiwidya Pradana", "Adam Rizky", "Muhammad Javier"],
    image: "geopolitics",
    featured: false,
    status: "Academic research · Team Kopi MVR",
    sourceReviewed: "2026-12-30"
  },
  {
    slug: "payment-analytics-dashboard",
    title: "Payment Analytics Dashboard",
    category: "Data Analytics",
    secondaryFocus: "Business Intelligence / Payment Performance",
    eyebrow: "Consistent definitions for payment reporting",
    summary: "A business intelligence reporting project developed during a RiseIT Consulting client engagement, using BigQuery SQL views and Looker Studio to analyze transaction outcomes, successful revenue, payment methods, and failure patterns.",
    problem: "Payment reporting requires consistent transaction-level definitions across raw status values, package metadata, payment methods and reporting periods.",
    approach: [
      "Normalize payment statuses and methods, classify transaction outcomes and deduplicate package lookup metadata in a transaction-grain fact view.",
      "Use Asia/Jakarta reporting dates and calculate successful revenue from successful transactions; define success rate against all transactions.",
      "Create reporting views for monthly and overall KPIs, failure reason proxies, payment method performance, package revenue, and status and outcome distributions.",
      "Generate a rolling six-calendar-month revenue view, including months without transactions, and connect the analytical views to Looker Studio."
    ],
    architecture: ["TiDB operational database", "Exported tables", "BigQuery raw dataset", "Transaction fact view", "Nine reporting views", "Looker Studio"],
    outcome: "The public repository provides an anonymized transaction fact view and nine SQL reporting views, with optional synthetic records and an illustrative Looker Studio dashboard preview.",
    limitations: "The repository is an anonymized implementation from a consulting engagement. All preview values and identifiers are fictional. No private client records or credentials are published, and no business performance improvement is claimed.",
    technologies: ["Google BigQuery", "GoogleSQL", "Looker Studio", "SQL reporting views", "Transaction data modeling", "Data normalization"],
    repositoryUrl: "https://github.com/Farscent/payment-analytics-dashboard",
    image: "payments",
    featured: false,
    status: "RiseIT Consulting · Anonymized reporting",
    sourceReviewed: "2026-12-30"
  }
];

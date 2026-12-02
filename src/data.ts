// All page content lives here, typed. Edit this file to change the text.

export interface Link {
  label: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  icon: string;
  items: string[];
}

export interface TimelineItem {
  title: string;
  meta?: string;
  text: string;
}

export interface Stat {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

/** A single horizontal bar in a project's "result" chart. */
export interface Metric {
  label: string;
  value: number;
  /** Maximum of the scale, used to compute bar width. */
  max: number;
  display: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  kind: string;
  notebook: string;
  sections: { heading: string; body: string }[];
  metricsTitle: string;
  metrics: Metric[];
  figure: { src: string; caption: string };
  resources: Link[];
  note: string;
}

export const profile = {
  name: "Nursultan Zheken",
  role: "Data Science Student · SDU University",
  intro:
    "I study Data Science at SDU University. I mostly work with Python and SQL, and I am interested in statistics, machine learning and data engineering. This portfolio contains three projects I worked on using music, movie and real estate data.",
  portrait: "images/portrait.jpg",
  email: "helpernurs1@gmail.com",
  github: "https://github.com/zheken0ff",
  linkedin: "https://www.linkedin.com/in/zheken0ff/",
};

export const stats: Stat[] = [
  { value: 232725, label: "Spotify tracks analyzed" },
  { value: 10000, label: "Movies scraped" },
  { value: 15000, label: "Apartment listings" },
  { value: 3.65, decimals: 2, suffix: " / 4", label: "GPA · Dean’s List" },
];

export const skills: SkillGroup[] = [
  {
    title: "Programming & analysis",
    icon: "⌘",
    items: ["Python", "SQL", "pandas", "NumPy", "scikit-learn", "Statistics", "Exploratory data analysis", "Data cleaning"],
  },
  {
    title: "Visualization & reporting",
    icon: "◔",
    items: ["Matplotlib", "Seaborn", "Power BI", "Power Query", "DAX", "Excel", "Google Sheets"],
  },
  {
    title: "Engineering & tools",
    icon: "⚙",
    items: ["ETL/ELT", "Data modeling", "Git", "GitHub", "Jupyter Notebook", "Apache Spark (developing)", "Apache Kafka (developing)"],
  },
];

export const experience: TimelineItem[] = [
  {
    title: "Tengizchevroil — Data Analyst Intern",
    meta: "July–August 2026",
    text: "Analyzed workforce data, automated shipment tracking using Python and Excel, and prepared operational reports.",
  },
  {
    title: "Todini Costruzioni Generali — Fuel Analyst",
    meta: "June–August 2025",
    text: "Tracked fuel consumption, inventory and vehicle records; consolidated operational data and prepared reports.",
  },
];

export const education: TimelineItem[] = [
  {
    title: "SDU University — BSc in Data Science",
    meta: "2024–2028",
    text: "GPA: 3.65/4.0 · Dean’s List.",
  },
  {
    title: "nFactorial School",
    meta: "May–September 2026",
    text: "Full grant for Data Analytics training.",
  },
  {
    title: "Freedom Holding Corp.",
    meta: "October 2026–May 2027 · ongoing",
    text: "Selected for one of 15 Data Engineering grants.",
  },
];

export const projects: Project[] = [
  {
    id: "spotify",
    title: "Spotify Audio Feature Analysis",
    tagline: "Audio characteristics and popularity",
    kind: "Individual project · Music data",
    notebook: "https://github.com/zheken0ff/spotify/blob/main/dataanalysis.ipynb",
    sections: [
      { heading: "Question", body: "How are audio features related to a song’s popularity?" },
      {
        heading: "Data",
        body: "I used a Spotify dataset with 232,725 track observations and 18 variables. After removing duplicates and unusually extreme values, 157,114 rows remained. Each row describes a track.",
      },
      {
        heading: "Method",
        body: "I cleaned the data, created additional features and calculated Pearson correlations to compare audio features with popularity. Correlation was suitable here because I wanted to study linear relationships, not predict popularity.",
      },
      {
        heading: "Main result",
        body: "Acousticness had a negative correlation with popularity (−0.328), while danceability had a weak positive correlation (0.190). This does not mean that changing either feature will make a song more popular.",
      },
      {
        heading: "What I learned",
        body: "This project taught me how to work with a large dataset and interpret correlations without treating them as causal effects.",
      },
    ],
    metricsTitle: "Correlation with popularity (|r|)",
    metrics: [
      { label: "Acousticness", value: 0.328, max: 0.5, display: "−0.328" },
      { label: "Danceability", value: 0.19, max: 0.5, display: "+0.190" },
    ],
    figure: {
      src: "images/spotify-heatmap.png",
      caption: "Figure 1. Correlation heatmap of numerical track features (unitless coefficients). Original notebook output.",
    },
    resources: [
      { label: "GitHub notebook", href: "https://github.com/zheken0ff/spotify/blob/main/dataanalysis.ipynb" },
      { label: "Dataset", href: "https://www.kaggle.com/datasets/zaheenhamidani/ultimate-spotify-tracks-db" },
      { label: "Spotify", href: "https://open.spotify.com/" },
    ],
    note: "Download SpotifyFeatures.csv from the linked dataset and place it beside the notebook or upload it in Google Colab.",
  },
  {
    id: "myshows",
    title: "MyShows Movie Data Analysis",
    tagline: "Movie ratings across genres",
    kind: "Individual project · Web scraping and analysis",
    notebook: "https://github.com/zheken0ff/MyShows/blob/main/RealGroup1Myshows.ipynb",
    sections: [
      { heading: "Question", body: "Which movie genres have the highest average IMDb ratings?" },
      {
        heading: "Data",
        body: "I collected movie listings from MyShows, including IMDb and Kinopoisk ratings. Each row represents one movie. The original data contained 10,000 rows and 10 variables; the cleaned data contained 7,031 rows and 16 variables.",
      },
      {
        heading: "Method",
        body: "I scraped the listings, converted movie durations, removed duplicates and filtered unusually extreme values. I then compared mean ratings by genre using descriptive statistics, since the aim was comparison rather than prediction.",
      },
      {
        heading: "Main result",
        body: "Documentaries had the highest mean IMDb rating (7.55 out of 10), followed by history and western films (both about 6.95). This comparison applies to the cleaned sample, not necessarily to all movies.",
      },
      {
        heading: "What I learned",
        body: "I learned how to turn website data into a usable dataset and compare groups after cleaning.",
      },
    ],
    metricsTitle: "Mean IMDb rating (0–10)",
    metrics: [
      { label: "Documentary", value: 7.55, max: 10, display: "7.55" },
      { label: "History", value: 6.95, max: 10, display: "≈6.95" },
      { label: "Western", value: 6.95, max: 10, display: "≈6.95" },
    ],
    figure: {
      src: "images/myshows-genres.png",
      caption: "Figure 2. Average IMDb rating by genre (0–10). Chart based on saved notebook results.",
    },
    resources: [
      { label: "GitHub notebook", href: "https://github.com/zheken0ff/MyShows/blob/main/RealGroup1Myshows.ipynb" },
      { label: "Data source", href: "https://myshows.me/" },
    ],
    note: "Run the scraping cell to generate myshows_movies_data.csv; select it in the Colab upload step if needed. Live source content may change.",
  },
  {
    id: "krisha",
    title: "Krisha.kz Real Estate Analysis and Price Prediction",
    tagline: "Apartment price prediction",
    kind: "Individual project · Regression",
    notebook: "https://github.com/zheken0ff/krisha.kz/blob/main/krisha.ipynb",
    sections: [
      {
        heading: "Question",
        body: "How accurately can apartment listing prices be predicted from property characteristics?",
      },
      {
        heading: "Data",
        body: "I collected apartment advertisements from Krisha.kz. Each row is a listing, not a completed sale. The original data contained 15,000 rows and 10 variables; 13,246 remained before the final duplicate removal and 13,213 were used for modeling.",
      },
      {
        heading: "Method",
        body: "I cleaned the data, created features, encoded districts and split the data into 80% training and 20% testing. I used linear regression as a baseline and Random Forest to account for nonlinear relationships. I compared R² (the share of price variation explained) and root mean squared error (RMSE), which measures prediction error in tenge.",
      },
      {
        heading: "Main result",
        body: "Random Forest explained 72.1% of test-set price variation, compared with 69.2% for linear regression. Its RMSE was lower (17.52 million KZT versus 18.41 million KZT), but the errors are still substantial.",
      },
      {
        heading: "What I learned",
        body: "I learned how to compare regression models on unseen data and why a higher R² does not necessarily mean that individual predictions are accurate.",
      },
    ],
    metricsTitle: "Test-set R² (share of price variation explained)",
    metrics: [
      { label: "Random Forest", value: 72.1, max: 100, display: "72.1%" },
      { label: "Linear regression", value: 69.2, max: 100, display: "69.2%" },
    ],
    figure: {
      src: "images/krisha-prediction.png",
      caption:
        "Figure 3. Random Forest: actual versus predicted listing prices (KZT). The diagonal indicates perfect predictions. Original notebook output.",
    },
    resources: [
      { label: "GitHub notebook", href: "https://github.com/zheken0ff/krisha.kz/blob/main/krisha.ipynb" },
      { label: "Data source", href: "https://krisha.kz/" },
    ],
    note: "Run data collection, cleaning and modeling cells in order. Respect site permissions and limits. Results may change when listings are collected again.",
  },
];

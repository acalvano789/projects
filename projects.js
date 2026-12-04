// Copy an entry to add another project. Keep PDFs in reports/ and images in images/.
window.projects = [
  {
    "title": "NBA Shot-Make Probability",
    "category": "Predictive modeling",
    "year": "",
    "description": "A logistic regression model estimating NBA shot-make probabilities from shot characteristics and defensive pressure.",
    "summary": "The writeup describes interaction selection, training and validation splits, and the trade-off between model complexity and stability. It includes a variable-importance plot and a distribution of predicted probabilities.",
    "tags": [
      "R",
      "Logistic regression",
      "Model validation"
    ],
    "image": "images/nba-shot-prediction.png",
    "links": [
      {
        "label": "Read full project writeup (PDF)",
        "url": "reports/nba-shot-prediction.pdf"
      }
    ]
  },
  {
    "title": "College Basketball Pace & Offensive Efficiency",
    "category": "Exploratory analysis",
    "year": "",
    "description": "An investigation of whether faster-paced college basketball teams have more efficient offenses.",
    "summary": "The report compares pace and offensive rating using a scatterplot and fitted line, reporting a weak positive correlation of r = 0.197 and discussing potential confounding factors.",
    "tags": [
      "Correlation",
      "Regression",
      "Basketball analytics"
    ],
    "image": "images/college-basketball-pace.png",
    "links": [
      {
        "label": "Read full project writeup (PDF)",
        "url": "reports/college-basketball-pace.pdf"
      }
    ]
  },
  {
    "title": "Bam Adebayo: An 83-Point Outlier",
    "category": "Probability & inference",
    "year": "",
    "description": "A statistical exploration of an exceptional scoring performance using a normal-distribution model.",
    "summary": "The report compares scoring distributions before and after the 83-point performance and uses a standardized statistic to examine how unusual the result is under a fitted normal model.",
    "tags": [
      "R",
      "Normal distribution",
      "Outlier analysis"
    ],
    "image": "images/bam-adebayo-scoring.png",
    "links": [
      {
        "label": "Read full project writeup (PDF)",
        "url": "reports/bam-adebayo-scoring.pdf"
      }
    ]
  }
];

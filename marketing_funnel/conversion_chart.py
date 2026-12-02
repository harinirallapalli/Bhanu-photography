# =========================================================
# CONVERSION RATE ANALYSIS CHART
# =========================================================

# Import Libraries
import pandas as pd
import matplotlib.pyplot as plt

# ---------------------------------------------------------
# Dataset
# ---------------------------------------------------------

data = {
    "Stage": [
        "Website Visitors",
        "Leads",
        "Qualified Leads",
        "Customers"
    ],

    "Conversion Rate": [
        100,
        25,
        48,
        25
    ]
}

# Create DataFrame
df = pd.DataFrame(data)

# ---------------------------------------------------------
# Chart Design
# ---------------------------------------------------------

plt.figure(figsize=(12, 7))

# Line Chart
plt.plot(
    df["Stage"],
    df["Conversion Rate"],
    marker='o',
    linewidth=4,
    markersize=15,
    color='blue'
)

# ---------------------------------------------------------
# Data Labels
# ---------------------------------------------------------

for i, value in enumerate(df["Conversion Rate"]):

    plt.text(
        i,
        value + 4,
        f"{value}%",
        ha='center',
        fontsize=14,
        fontweight='bold',
        color='blue'
    )

# ---------------------------------------------------------
# Title and Labels
# ---------------------------------------------------------

plt.title(
    "Conversion Rate Analysis",
    fontsize=28,
    fontweight='bold'
)

plt.xlabel(
    "Stages",
    fontsize=18
)

plt.ylabel(
    "Conversion Rate (%)",
    fontsize=18
)

# ---------------------------------------------------------
# Grid
# ---------------------------------------------------------

plt.grid(
    True,
    linestyle='--',
    alpha=0.5
)

# ---------------------------------------------------------
# Final Output
# ---------------------------------------------------------

plt.tight_layout()

plt.show()
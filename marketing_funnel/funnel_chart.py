# =========================================================
# MARKETING FUNNEL PERFORMANCE CHART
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

    "Users": [
        10000,
        2500,
        1200,
        300
    ]
}

# Create DataFrame
df = pd.DataFrame(data)

# ---------------------------------------------------------
# Chart Size
# ---------------------------------------------------------

plt.figure(figsize=(12, 7))

# ---------------------------------------------------------
# Colors
# ---------------------------------------------------------

colors = [
    'blue',
    'green',
    'orange',
    'purple'
]

# ---------------------------------------------------------
# Horizontal Bar Chart
# ---------------------------------------------------------

bars = plt.barh(
    df["Stage"],
    df["Users"],
    color=colors
)

# ---------------------------------------------------------
# Add Data Labels
# ---------------------------------------------------------

for bar in bars:

    width = bar.get_width()

    plt.text(
        width + 100,
        bar.get_y() + bar.get_height() / 2,
        f"{width:,}",
        va='center',
        fontsize=14,
        fontweight='bold'
    )

# ---------------------------------------------------------
# Title and Labels
# ---------------------------------------------------------

plt.title(
    "Marketing Funnel Performance",
    fontsize=28,
    fontweight='bold'
)

plt.xlabel(
    "Users",
    fontsize=18
)

# ---------------------------------------------------------
# Invert Funnel Order
# ---------------------------------------------------------

plt.gca().invert_yaxis()

# ---------------------------------------------------------
# Grid
# ---------------------------------------------------------

plt.grid(
    axis='x',
    linestyle='--',
    alpha=0.4
)

# ---------------------------------------------------------
# Final Output
# ---------------------------------------------------------

plt.tight_layout()

plt.show()
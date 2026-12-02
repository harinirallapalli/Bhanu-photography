# =========================================================
# MARKETING FUNNEL & CONVERSION PERFORMANCE DASHBOARD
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
# Conversion Rate Data
# ---------------------------------------------------------

conversion_rate = [
    100,
    25,
    48,
    25
]

# ---------------------------------------------------------
# Drop-Off Data
# ---------------------------------------------------------

drop_off = [
    7500,
    1300,
    900
]

drop_labels = [
    "Visitors to Leads",
    "Leads to Qualified Leads",
    "Qualified Leads to Customers"
]

# ---------------------------------------------------------
# Dashboard Figure
# ---------------------------------------------------------

fig = plt.figure(figsize=(20, 12))

fig.suptitle(
    "MARKETING FUNNEL & CONVERSION PERFORMANCE DASHBOARD",
    fontsize=24,
    fontweight='bold',
    color='navy'
)

# ---------------------------------------------------------
# KPI CARDS
# ---------------------------------------------------------

# KPI 1
ax1 = plt.subplot(3, 4, 1)

ax1.text(
    0.5,
    0.5,
    "TOTAL VISITORS\n\n10,000",
    fontsize=20,
    ha='center',
    color='blue',
    fontweight='bold'
)

ax1.set_xticks([])
ax1.set_yticks([])

# KPI 2
ax2 = plt.subplot(3, 4, 2)

ax2.text(
    0.5,
    0.5,
    "TOTAL LEADS\n\n2,500",
    fontsize=20,
    ha='center',
    color='green',
    fontweight='bold'
)

ax2.set_xticks([])
ax2.set_yticks([])

# KPI 3
ax3 = plt.subplot(3, 4, 3)

ax3.text(
    0.5,
    0.5,
    "QUALIFIED LEADS\n\n1,200",
    fontsize=20,
    ha='center',
    color='orange',
    fontweight='bold'
)

ax3.set_xticks([])
ax3.set_yticks([])

# KPI 4
ax4 = plt.subplot(3, 4, 4)

ax4.text(
    0.5,
    0.5,
    "CUSTOMERS\n\n300",
    fontsize=20,
    ha='center',
    color='purple',
    fontweight='bold'
)

ax4.set_xticks([])
ax4.set_yticks([])

# ---------------------------------------------------------
# Marketing Funnel Chart
# ---------------------------------------------------------

ax5 = plt.subplot(3, 3, 4)

colors = ['blue', 'green', 'orange', 'purple']

bars = ax5.barh(
    df["Stage"],
    df["Users"],
    color=colors
)

ax5.set_title(
    "MARKETING FUNNEL",
    fontsize=16,
    fontweight='bold'
)

ax5.set_xlabel("Users")

ax5.invert_yaxis()

# Data Labels
for bar in bars:

    width = bar.get_width()

    ax5.text(
        width + 100,
        bar.get_y() + bar.get_height() / 2,
        f"{width:,}",
        va='center',
        fontsize=12,
        fontweight='bold'
    )

# ---------------------------------------------------------
# Conversion Rate Chart
# ---------------------------------------------------------

ax6 = plt.subplot(3, 3, 5)

ax6.plot(
    df["Stage"],
    conversion_rate,
    marker='o',
    linewidth=4,
    markersize=12,
    color='blue'
)

ax6.set_title(
    "CONVERSION RATE ANALYSIS",
    fontsize=16,
    fontweight='bold'
)

ax6.set_ylabel("Conversion Rate (%)")

ax6.grid(True, linestyle='--', alpha=0.5)

# Data Labels
for i, value in enumerate(conversion_rate):

    ax6.text(
        i,
        value + 4,
        f"{value}%",
        ha='center',
        fontsize=12,
        fontweight='bold',
        color='blue'
    )

# ---------------------------------------------------------
# Users by Stage Bar Chart
# ---------------------------------------------------------

ax7 = plt.subplot(3, 3, 6)

bars2 = ax7.bar(
    df["Stage"],
    df["Users"],
    color=colors
)

ax7.set_title(
    "USERS BY STAGE",
    fontsize=16,
    fontweight='bold'
)

ax7.set_ylabel("Users")

# Data Labels
for bar in bars2:

    height = bar.get_height()

    ax7.text(
        bar.get_x() + bar.get_width()/2,
        height + 200,
        f"{height:,}",
        ha='center',
        fontsize=11,
        fontweight='bold'
    )

# ---------------------------------------------------------
# Customer Drop-Off Pie Chart
# ---------------------------------------------------------

ax8 = plt.subplot(3, 3, 7)

pie_colors = ['blue', 'green', 'orange']

ax8.pie(
    drop_off,
    labels=drop_labels,
    autopct='%1.1f%%',
    colors=pie_colors,
    startangle=90,
    wedgeprops={'edgecolor': 'white', 'linewidth': 3}
)

ax8.set_title(
    "CUSTOMER DROP-OFF",
    fontsize=16,
    fontweight='bold'
)

# ---------------------------------------------------------
# Drop-Off Bar Chart
# ---------------------------------------------------------

ax9 = plt.subplot(3, 3, 8)

bars3 = ax9.bar(
    drop_labels,
    drop_off,
    color=pie_colors
)

ax9.set_title(
    "DROP-OFF BY STAGE",
    fontsize=16,
    fontweight='bold'
)

ax9.set_ylabel("Drop-Off")

# Data Labels
for bar in bars3:

    height = bar.get_height()

    ax9.text(
        bar.get_x() + bar.get_width()/2,
        height + 100,
        f"{height:,}",
        ha='center',
        fontsize=11,
        fontweight='bold'
    )

# ---------------------------------------------------------
# Empty Space
# ---------------------------------------------------------

ax10 = plt.subplot(3, 3, 9)

ax10.axis('off')



# ---------------------------------------------------------
# Console Output
# ---------------------------------------------------------

print("\n========== Marketing Funnel Analysis ==========\n")

print(df)

print("\n========== Key Insights ==========\n")

print("1. Highest customer drop-off occurs between")
print("   Website Visitors and Leads.\n")

print("2. Lead-to-customer conversion is low.\n")

print("3. Funnel optimization is needed to improve")
print("   customer acquisition.\n")

print("\n========== Recommendations ==========\n")

print("✔ Improve landing page quality")

print("✔ Use retargeting advertisements")

print("✔ Optimize lead nurturing campaigns")

print("✔ Simplify signup and checkout process")

print("✔ Focus on high-performing channels")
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
# Conversion Rate Calculation
# ---------------------------------------------------------

conversion_rate = []

for i in range(len(df)):

    if i == 0:
        conversion_rate.append(100)

    else:
        rate = (df.loc[i, "Users"] / df.loc[i - 1, "Users"]) * 100
        conversion_rate.append(round(rate, 2))

df["Conversion Rate (%)"] = conversion_rate

# ---------------------------------------------------------
# Drop-Off Calculation
# ---------------------------------------------------------

drop_off = []

for i in range(len(df)):

    if i == 0:
        drop_off.append(0)

    else:
        loss = df.loc[i - 1, "Users"] - df.loc[i, "Users"]
        drop_off.append(loss)

df["Drop-Off"] = drop_off

# ---------------------------------------------------------
# Dashboard Layout
# ---------------------------------------------------------

fig = plt.figure(figsize=(18, 10))

fig.suptitle(
    "MARKETING FUNNEL & CONVERSION PERFORMANCE DASHBOARD",
    fontsize=22,
    fontweight='bold'
)

# ---------------------------------------------------------
# KPI CARDS
# ---------------------------------------------------------

colors = ['blue', 'green', 'orange', 'purple']

# Total Visitors
plt.subplot(3, 3, 1)

plt.text(
    0.5,
    0.5,
    "TOTAL VISITORS\n10,000",
    fontsize=20,
    ha='center',
    color='blue'
)

plt.axis('off')

# Total Leads
plt.subplot(3, 3, 2)

plt.text(
    0.5,
    0.5,
    "TOTAL LEADS\n2,500",
    fontsize=20,
    ha='center',
    color='green'
)

plt.axis('off')

# Customers
plt.subplot(3, 3, 3)

plt.text(
    0.5,
    0.5,
    "CUSTOMERS\n300",
    fontsize=20,
    ha='center',
    color='purple'
)

plt.axis('off')

# ---------------------------------------------------------
# Marketing Funnel Chart
# ---------------------------------------------------------

plt.subplot(3, 3, 4)

plt.barh(
    df["Stage"],
    df["Users"],
    color=colors
)

plt.title("Marketing Funnel")

plt.xlabel("Users")

plt.gca().invert_yaxis()

# ---------------------------------------------------------
# Conversion Rate Line Chart
# ---------------------------------------------------------

plt.subplot(3, 3, 5)

plt.plot(
    df["Stage"],
    df["Conversion Rate (%)"],
    marker='o',
    linewidth=3,
    color='blue'
)

plt.title("Conversion Rate Analysis")

plt.xlabel("Stages")

plt.ylabel("Conversion Rate (%)")

plt.grid(True)

# ---------------------------------------------------------
# Users by Stage Bar Chart
# ---------------------------------------------------------

plt.subplot(3, 3, 6)

plt.bar(
    df["Stage"],
    df["Users"],
    color=colors
)

plt.title("Users by Stage")

plt.ylabel("Users")

# ---------------------------------------------------------
# Customer Drop-Off Pie Chart
# ---------------------------------------------------------

plt.subplot(3, 3, 7)

pie_data = [7500, 1300, 900]

drop_labels = [
    "Visitors to Leads",
    "Leads to Qualified Leads",
    "Qualified Leads to Customers"
]

pie_colors = ['blue', 'green', 'orange']

plt.pie(
    pie_data,
    labels=drop_labels,
    autopct='%1.1f%%',
    colors=pie_colors
)

plt.title("Customer Drop-Off")

# ---------------------------------------------------------
# Drop-Off Bar Chart
# ---------------------------------------------------------

plt.subplot(3, 3, 8)

plt.bar(
    drop_labels,
    pie_data,
    color=pie_colors
)

plt.title("Drop-Off by Stage")

plt.ylabel("Drop-Off")

# ---------------------------------------------------------
# Empty Space
# ---------------------------------------------------------

plt.subplot(3, 3, 9)

plt.axis('off')



# ---------------------------------------------------------
# Print Funnel Analysis Table
# ---------------------------------------------------------

print("\n========== Marketing Funnel Analysis ==========\n")

print(df)

# ---------------------------------------------------------
# Key Insights
# ---------------------------------------------------------

print("\n========== Key Insights ==========\n")

print("1. Highest customer drop-off occurs between")
print("   Website Visitors and Leads.\n")

print("2. Lead-to-customer conversion is low.\n")

print("3. Funnel optimization is needed to improve")
print("   customer acquisition.\n")

# ---------------------------------------------------------
# Recommendations
# ---------------------------------------------------------

print("\n========== Recommendations ==========\n")

print("✔ Improve landing page quality")

print("✔ Use retargeting advertisements")

print("✔ Optimize lead nurturing campaigns")

print("✔ Simplify signup and checkout process")

print("✔ Focus on high-performing channels")


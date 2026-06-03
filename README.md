# EPS Calculator

A web-based application for calculating **Basic EPS** and **Diluted EPS** (Earnings Per Share) under various financial scenarios.

## Features

- 📊 **Calculate Basic & Diluted EPS** - Compute earnings per share with support for multiple dilutive securities
- 🔄 **Multiple Scenarios** - Create and save multiple financial scenarios for comparison
- 📈 **Scenario Comparison** - Compare key metrics across different scenarios side-by-side
- 📜 **History Tracking** - View all created scenarios with timestamps and statistics
- 💾 **Local Storage** - All data is persisted in your browser's local storage
- 🎨 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

## What It Calculates

### Basic EPS
```
Basic EPS = Net Income / Weighted Average Shares Outstanding
```

### Diluted EPS
Accounts for the dilutive effect of:
- Stock Options (Treasury Stock Method)
- Convertible Bonds
- Warrants
- Restricted Stock Units (RSUs)

```
Diluted EPS = Net Income / (Basic Shares + Dilutive Securities)
```

## Getting Started

### Prerequisites
- Node.js 14+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/EPS_CALCULATOR.git
cd EPS_CALCULATOR
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

## Usage

### Creating a Scenario

1. Go to the **Calculator** tab
2. Enter your financial data:
   - Scenario name (e.g., "Base Case", "Bull Case")
   - Net income
   - Basic shares outstanding
   - Dilutive securities details
3. Click **"Calculate & Save Scenario"**

### Comparing Scenarios

1. Go to the **Comparison** tab
2. Select the scenarios you want to compare
3. View side-by-side comparisons of:
   - EPS metrics
   - Financial inputs
   - Dilutive securities
   - Statistical summaries

### Viewing History

1. Go to the **History** tab
2. See all created scenarios in reverse chronological order
3. View aggregate statistics across all scenarios
4. Clear all scenarios if needed

## Input Fields Explained

| Field | Description |
|-------|-------------|
| **Scenario Name** | A descriptive name for your scenario (e.g., "Base Case", "Optimistic") |
| **Net Income** | Company's net income in millions |
| **Basic Shares Outstanding** | Number of basic shares outstanding in millions |
| **Stock Options** | Number of outstanding stock options in millions |
| **Option Exercise Price** | Average strike price of the stock options |
| **Current Stock Price** | Current market price per share |
| **Convertible Bonds** | Equivalent number of shares if converted in millions |
| **Warrants** | Number of outstanding warrants in millions |
| **Restricted Stock Units** | Number of unvested RSUs in millions |

## Technical Stack

- **Frontend Framework**: Vue.js 3
- **Build Tool**: Vite
- **Styling**: CSS3 with responsive design
- **Storage**: Browser LocalStorage API

## File Structure

```
EPS_CALCULATOR/
├── index.html              # Entry HTML file
├── package.json            # Project dependencies
├── vite.config.js          # Vite configuration
├── src/
│   ├── main.js             # Vue app entry point
│   ├── App.vue             # Root component
│   └── components/
│       ├── ScenarioInput.vue           # Input form component
│       ├── ScenariosList.vue           # Display saved scenarios
│       ├── ScenariosComparison.vue     # Compare scenarios
│       └── ScenariosHistory.vue        # View history
└── README.md               # This file
```

## Data Privacy

All calculations and data storage occur locally in your browser. No data is sent to any server.

## License

MIT License - See LICENSE file for details

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or feature requests, please open an issue on GitHub.

---

**Version**: 1.0.0  
**Last Updated**: June 2024

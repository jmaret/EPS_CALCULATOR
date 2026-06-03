<template>
  <div class="scenarios-comparison">
    <h2>Scenario Comparison</h2>
    <div v-if="scenarios.length < 2" class="empty-state">
      <p>Create at least 2 scenarios to compare them.</p>
    </div>
    <div v-else>
      <div class="comparison-controls">
        <div class="checkbox-group">
          <label v-for="scenario in scenarios" :key="scenario.id" class="checkbox">
            <input 
              v-model="selectedIds"
              type="checkbox"
              :value="scenario.id"
            >
            {{ scenario.name }}
          </label>
        </div>
      </div>

      <div v-if="selectedScenarios.length > 0" class="comparison-tables">
        <!-- Summary Table -->
        <div class="table-section">
          <h3>EPS Summary</h3>
          <div class="table-wrapper">
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Scenario</th>
                  <th>Basic EPS</th>
                  <th>Diluted EPS</th>
                  <th>EPS Reduction</th>
                  <th>Dilutive Impact</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="scenario in selectedScenarios" :key="scenario.id">
                  <td class="scenario-name">{{ scenario.name }}</td>
                  <td class="value-cell">${{ scenario.results.basicEPS }}</td>
                  <td class="value-cell">${{ scenario.results.dilutedEPS }}</td>
                  <td class="value-cell">{{ scenario.results.epsReduction }}%</td>
                  <td class="value-cell">{{ scenario.results.dilutiveImpact }}%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Inputs Table -->
        <div class="table-section">
          <h3>Financial Inputs</h3>
          <div class="table-wrapper">
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Scenario</th>
                  <th>Net Income ($M)</th>
                  <th>Basic Shares (M)</th>
                  <th>Diluted Shares (M)</th>
                  <th>Stock Options (M)</th>
                  <th>Option Price ($)</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="scenario in selectedScenarios" :key="scenario.id">
                  <td class="scenario-name">{{ scenario.name }}</td>
                  <td>{{ scenario.netIncome.toFixed(2) }}</td>
                  <td>{{ scenario.results.basicShares }}</td>
                  <td>{{ scenario.results.dilutedShares }}</td>
                  <td>{{ scenario.stockOptions.toFixed(2) }}</td>
                  <td>${{ scenario.optionPrice.toFixed(2) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Other Securities Table -->
        <div class="table-section">
          <h3>Other Dilutive Securities</h3>
          <div class="table-wrapper">
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Scenario</th>
                  <th>Convertible Bonds (M)</th>
                  <th>Warrants (M)</th>
                  <th>RSUs (M)</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="scenario in selectedScenarios" :key="scenario.id">
                  <td class="scenario-name">{{ scenario.name }}</td>
                  <td>{{ scenario.convertibleBonds.toFixed(2) }}</td>
                  <td>{{ scenario.warrants.toFixed(2) }}</td>
                  <td>{{ scenario.restrictedStockUnits.toFixed(2) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Statistics -->
        <div class="statistics">
          <h3>Comparison Statistics</h3>
          <div class="stats-grid">
            <div class="stat-card">
              <span class="stat-label">Highest Basic EPS</span>
              <span class="stat-value">${{ highestBasicEPS }}</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">Highest Diluted EPS</span>
              <span class="stat-value">${{ highestDilutedEPS }}</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">Avg EPS Reduction</span>
              <span class="stat-value">{{ avgEPSReduction }}%</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">Max Dilutive Impact</span>
              <span class="stat-value">{{ maxDilutiveImpact }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    scenarios: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      selectedIds: []
    }
  },
  computed: {
    selectedScenarios() {
      return this.scenarios.filter(s => this.selectedIds.includes(s.id))
    },
    highestBasicEPS() {
      if (this.selectedScenarios.length === 0) return '0.00'
      return Math.max(...this.selectedScenarios.map(s => parseFloat(s.results.basicEPS))).toFixed(2)
    },
    highestDilutedEPS() {
      if (this.selectedScenarios.length === 0) return '0.00'
      return Math.max(...this.selectedScenarios.map(s => parseFloat(s.results.dilutedEPS))).toFixed(2)
    },
    avgEPSReduction() {
      if (this.selectedScenarios.length === 0) return '0.00'
      const total = this.selectedScenarios.reduce((sum, s) => sum + parseFloat(s.results.epsReduction), 0)
      return (total / this.selectedScenarios.length).toFixed(2)
    },
    maxDilutiveImpact() {
      if (this.selectedScenarios.length === 0) return '0.00'
      return Math.max(...this.selectedScenarios.map(s => parseFloat(s.results.dilutiveImpact))).toFixed(2)
    }
  },
  mounted() {
    if (this.scenarios.length > 0) {
      this.selectedIds = [this.scenarios[0].id]
    }
  }
}
</script>

<style scoped>
.scenarios-comparison h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #999;
  font-size: 1.1rem;
}

.comparison-controls {
  margin-bottom: 30px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
}

.checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.checkbox {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-weight: 500;
  color: #333;
}

.checkbox input[type="checkbox"] {
  margin-right: 8px;
  cursor: pointer;
}

.comparison-tables {
  margin-bottom: 30px;
}

.table-section {
  margin-bottom: 30px;
}

.table-section h3 {
  color: #333;
  margin-bottom: 12px;
  font-size: 1.2rem;
}

.table-wrapper {
  overflow-x: auto;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
}

.comparison-table thead {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
}

.comparison-table th {
  padding: 14px;
  text-align: left;
  font-size: 0.95rem;
}

.comparison-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #e0e0e0;
}

.comparison-table tbody tr:hover {
  background: #f9f9f9;
}

.scenario-name {
  font-weight: 600;
  color: #333;
  min-width: 150px;
}

.value-cell {
  text-align: right;
  font-weight: 500;
  color: #667eea;
}

.statistics {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
}

.statistics h3 {
  color: #333;
  margin-bottom: 16px;
  font-size: 1.2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.stat-card {
  background: white;
  padding: 16px;
  border-radius: 8px;
  border: 2px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.stat-label {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 8px;
  font-weight: 500;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: 700;
  color: #667eea;
}

@media (max-width: 768px) {
  .checkbox-group {
    flex-direction: column;
    gap: 10px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .comparison-table {
    font-size: 0.9rem;
  }

  .comparison-table th,
  .comparison-table td {
    padding: 10px 8px;
  }
}
</style>

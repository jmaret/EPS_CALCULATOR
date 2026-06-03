<template>
  <div class="scenarios-list">
    <h2>Saved Scenarios</h2>
    <div v-if="scenarios.length === 0" class="empty-state">
      <p>No scenarios yet. Create your first scenario above!</p>
    </div>
    <div v-else class="scenarios-grid">
      <div v-for="scenario in scenarios" :key="scenario.id" class="scenario-card">
        <div class="card-header">
          <h3>{{ scenario.name }}</h3>
          <button @click="$emit('delete', scenario.id)" class="btn-delete" title="Delete scenario">
            ✕
          </button>
        </div>

        <div class="card-body">
          <div class="input-summary">
            <p><strong>Net Income:</strong> ${{ scenario.netIncome.toFixed(2) }}M</p>
            <p><strong>Basic Shares:</strong> {{ scenario.basicShares.toFixed(2) }}M</p>
          </div>

          <div class="divider"></div>

          <div class="results">
            <div class="result-item">
              <span class="label">Basic EPS</span>
              <span class="value">${{ scenario.results.basicEPS }}</span>
            </div>
            <div class="result-item">
              <span class="label">Diluted EPS</span>
              <span class="value">${{ scenario.results.dilutedEPS }}</span>
            </div>
            <div class="result-item">
              <span class="label">Dilutive Impact</span>
              <span class="value">{{ scenario.results.dilutiveImpact }}%</span>
            </div>
            <div class="result-item">
              <span class="label">EPS Reduction</span>
              <span class="value">{{ scenario.results.epsReduction }}%</span>
            </div>
          </div>

          <div v-if="scenario.notes" class="notes">
            <p><strong>Notes:</strong> {{ scenario.notes }}</p>
          </div>

          <div class="timestamp">
            {{ scenario.createdAt }}
          </div>
        </div>

        <div class="card-details">
          <details>
            <summary>View Details & Calculations</summary>
            <div class="details-content">
              <div class="section">
                <h4>Input Summary</h4>
                <p><strong>Diluted Shares:</strong> {{ scenario.results.dilutedShares }}M</p>
                <p><strong>Stock Options:</strong> {{ scenario.stockOptions.toFixed(2) }}M</p>
                <p><strong>Option Price:</strong> ${{ scenario.optionPrice.toFixed(2) }}</p>
                <p><strong>Stock Price:</strong> ${{ scenario.stockPrice.toFixed(2) }}</p>
                <p v-if="scenario.convertibleBonds > 0"><strong>Convertible Bonds:</strong> {{ scenario.convertibleBonds.toFixed(2) }}M</p>
                <p v-if="scenario.warrants > 0"><strong>Warrants:</strong> {{ scenario.warrants.toFixed(2) }}M</p>
                <p v-if="scenario.restrictedStockUnits > 0"><strong>RSUs:</strong> {{ scenario.restrictedStockUnits.toFixed(2) }}M</p>
              </div>

              <div class="section">
                <h4>Calculation Methodology</h4>
                <div class="formula">
                  <p><strong>Basic EPS Formula:</strong></p>
                  <div class="code-block">
                    Basic EPS = Net Income / Weighted Average Basic Shares Outstanding
                  </div>
                  <p class="calculation">
                    = ${{ scenario.netIncome.toFixed(2) }}M / {{ scenario.basicShares.toFixed(2) }}M 
                    = <strong>${{ scenario.results.basicEPS }}</strong>
                  </p>
                </div>

                <div class="formula">
                  <p><strong>Diluted EPS Formula:</strong></p>
                  <div class="code-block">
                    Diluted EPS = Net Income / Weighted Average Diluted Shares
                  </div>
                  <p class="calculation">
                    = ${{ scenario.netIncome.toFixed(2) }}M / {{ scenario.results.dilutedShares }}M 
                    = <strong>${{ scenario.results.dilutedEPS }}</strong>
                  </p>
                </div>

                <div class="formula">
                  <p><strong>Dilutive Shares Calculation:</strong></p>
                  <div class="code-block">
                    Diluted Shares = Basic Shares + Dilutive Securities
                  </div>
                  <p class="calculation">
                    = {{ scenario.basicShares.toFixed(2) }} + {{ getOptionsDilution(scenario).toFixed(2) }} + {{ scenario.convertibleBonds.toFixed(2) }} + {{ scenario.warrants.toFixed(2) }} + {{ scenario.restrictedStockUnits.toFixed(2) }}
                  </p>
                  <p class="calculation">
                    = <strong>{{ scenario.results.dilutedShares }}M</strong>
                  </p>
                </div>

                <div v-if="scenario.stockOptions > 0 && scenario.optionPrice > 0 && scenario.stockPrice > 0" class="formula">
                  <p><strong>Treasury Stock Method (Options):</strong></p>
                  <p class="rule">Used to calculate the dilutive effect of stock options and warrants</p>
                  <div class="code-block">
                    Shares Repurchased = (Options × Exercise Price) / Current Stock Price
                  </div>
                  <p class="calculation">
                    = ({{ scenario.stockOptions.toFixed(2) }}M × ${{ scenario.optionPrice.toFixed(2) }}) / ${{ scenario.stockPrice.toFixed(2) }}
                  </p>
                  <p class="calculation">
                    = ${{ (scenario.stockOptions * scenario.optionPrice).toFixed(2) }}M / ${{ scenario.stockPrice.toFixed(2) }}
                  </p>
                  <p class="calculation">
                    = {{ ((scenario.stockOptions * scenario.optionPrice) / scenario.stockPrice).toFixed(2) }}M (shares repurchased)
                  </p>
                  <div class="code-block">
                    Net Dilutive Effect = Options Issued - Shares Repurchased
                  </div>
                  <p class="calculation">
                    = {{ scenario.stockOptions.toFixed(2) }}M - {{ ((scenario.stockOptions * scenario.optionPrice) / scenario.stockPrice).toFixed(2) }}M
                  </p>
                  <p class="calculation">
                    = <strong>{{ getOptionsDilution(scenario).toFixed(2) }}M</strong> net dilutive shares
                  </p>
                </div>
              </div>

              <div class="section">
                <h4>Dilution Impact Metrics</h4>
                <p><strong>Dilutive Impact:</strong> {{ scenario.results.dilutiveImpact }}%</p>
                <p class="rule">Percentage increase in shares from dilutive securities</p>
                <p class="calculation">
                  = (({{ scenario.results.dilutedShares }} - {{ scenario.basicShares.toFixed(2) }}) / {{ scenario.basicShares.toFixed(2) }}) × 100
                </p>

                <p style="margin-top: 12px;"><strong>EPS Reduction:</strong> {{ scenario.results.epsReduction }}%</p>
                <p class="rule">Percentage decrease in EPS due to dilution</p>
                <p class="calculation">
                  = ((${{ scenario.results.basicEPS }} - ${{ scenario.results.dilutedEPS }}) / ${{ scenario.results.basicEPS }}) × 100
                </p>
              </div>

              <div class="section">
                <h4>EPS Calculation Rules</h4>
                <ul class="rules-list">
                  <li><strong>Basic EPS:</strong> Only includes actual shares outstanding</li>
                  <li><strong>Diluted EPS:</strong> Includes all potentially dilutive securities using the treasury stock method</li>
                  <li><strong>Treasury Stock Method:</strong> Assumes proceeds from exercise are used to repurchase shares at current market price</li>
                  <li><strong>Net Dilution:</strong> Only the net difference between issued and repurchased shares is counted</li>
                  <li><strong>Convertible Securities:</strong> Included at full conversion ratio if dilutive</li>
                  <li><strong>Warrants:</strong> Treated like options using the treasury stock method</li>
                  <li><strong>RSUs:</strong> Counted as issued shares (assumed already vested)</li>
                </ul>
              </div>
            </div>
          </details>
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
  methods: {
    getOptionsDilution(scenario) {
      if (scenario.stockOptions > 0 && scenario.optionPrice > 0 && scenario.stockPrice > 0) {
        const proceedsFromExercise = scenario.stockOptions * scenario.optionPrice
        const sharesRepurchased = proceedsFromExercise / scenario.stockPrice
        return scenario.stockOptions - sharesRepurchased
      }
      return 0
    }
  }
}
</script>

<style scoped>
.scenarios-list h2 {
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

.scenarios-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

.scenario-card {
  background: #f9f9f9;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  padding: 20px;
  transition: all 0.3s ease;
}

.scenario-card:hover {
  border-color: #667eea;
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.2);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.card-header h3 {
  color: #333;
  font-size: 1.2rem;
  margin: 0;
}

.btn-delete {
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.btn-delete:hover {
  background: #ff5252;
  transform: scale(1.1);
}

.input-summary {
  font-size: 0.9rem;
  color: #666;
}

.input-summary p {
  margin: 6px 0;
}

.divider {
  height: 1px;
  background: #ddd;
  margin: 15px 0;
}

.results {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 15px 0;
}

.result-item {
  background: white;
  padding: 12px;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid #e0e0e0;
}

.result-item .label {
  font-size: 0.85rem;
  color: #999;
  margin-bottom: 4px;
}

.result-item .value {
  font-size: 1.3rem;
  font-weight: 700;
  color: #667eea;
}

.notes {
  background: white;
  padding: 12px;
  border-radius: 6px;
  border-left: 4px solid #667eea;
  margin: 15px 0;
  font-size: 0.9rem;
}

.notes p {
  margin: 0;
  color: #555;
}

.timestamp {
  font-size: 0.8rem;
  color: #999;
  text-align: right;
  margin-top: 15px;
}

.card-details {
  margin-top: 15px;
}

.card-details details {
  cursor: pointer;
}

.card-details summary {
  color: #667eea;
  font-weight: 600;
  padding: 8px;
  user-select: none;
}

.card-details summary:hover {
  text-decoration: underline;
}

.details-content {
  background: white;
  padding: 12px;
  border-radius: 6px;
  margin-top: 8px;
  font-size: 0.9rem;
}

.details-content p {
  margin: 6px 0;
  color: #555;
}

.section {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.section:last-child {
  border-bottom: none;
}

.section h4 {
  color: #333;
  margin: 0 0 12px 0;
  font-size: 1rem;
  font-weight: 600;
}

.formula {
  background: #f5f5f5;
  padding: 12px;
  border-radius: 6px;
  margin-bottom: 12px;
  border-left: 3px solid #667eea;
}

.formula p {
  margin: 8px 0;
  font-size: 0.9rem;
  color: #333;
}

.code-block {
  background: #e8e8f0;
  padding: 10px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  color: #333;
  margin: 8px 0;
  border-left: 2px solid #667eea;
  overflow-x: auto;
}

.calculation {
  font-size: 0.85rem;
  color: #666;
  background: #fafafa;
  padding: 8px;
  border-radius: 4px;
  margin: 6px 0;
  font-family: 'Courier New', monospace;
  line-height: 1.4;
}

.calculation strong {
  color: #667eea;
  font-weight: 700;
}

.rule {
  font-size: 0.85rem;
  color: #888;
  font-style: italic;
  margin: 6px 0;
}

.rules-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.rules-list li {
  padding: 10px;
  margin: 8px 0;
  background: #f9f9f9;
  border-radius: 4px;
  border-left: 3px solid #667eea;
  font-size: 0.9rem;
  color: #555;
  line-height: 1.5;
}

.rules-list li strong {
  color: #333;
  font-weight: 600;
}

@media (max-width: 768px) {
  .scenarios-grid {
    grid-template-columns: 1fr;
  }

  .results {
    grid-template-columns: 1fr;
  }

  .code-block {
    font-size: 0.8rem;
  }

  .calculation {
    font-size: 0.8rem;
  }
}
</style>

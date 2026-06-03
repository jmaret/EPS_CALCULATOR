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
            <summary>View Details</summary>
            <div class="details-content">
              <p><strong>Diluted Shares:</strong> {{ scenario.results.dilutedShares }}M</p>
              <p><strong>Stock Options:</strong> {{ scenario.stockOptions.toFixed(2) }}M</p>
              <p><strong>Option Price:</strong> ${{ scenario.optionPrice.toFixed(2) }}</p>
              <p><strong>Stock Price:</strong> ${{ scenario.stockPrice.toFixed(2) }}</p>
              <p v-if="scenario.convertibleBonds > 0"><strong>Convertible Bonds:</strong> {{ scenario.convertibleBonds.toFixed(2) }}M</p>
              <p v-if="scenario.warrants > 0"><strong>Warrants:</strong> {{ scenario.warrants.toFixed(2) }}M</p>
              <p v-if="scenario.restrictedStockUnits > 0"><strong>RSUs:</strong> {{ scenario.restrictedStockUnits.toFixed(2) }}M</p>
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

@media (max-width: 768px) {
  .scenarios-grid {
    grid-template-columns: 1fr;
  }

  .results {
    grid-template-columns: 1fr;
  }
}
</style>

<template>
  <div class="scenarios-history">
    <div class="history-header">
      <h2>Scenarios History</h2>
      <button v-if="scenarios.length > 0" @click="$emit('clear')" class="btn-clear">
        Clear All
      </button>
    </div>

    <div v-if="scenarios.length === 0" class="empty-state">
      <p>No scenarios created yet.</p>
    </div>

    <div v-else class="history-content">
      <div class="history-stats">
        <div class="stat">
          <span class="stat-number">{{ scenarios.length }}</span>
          <span class="stat-label">Total Scenarios</span>
        </div>
        <div class="stat">
          <span class="stat-number">${{ totalNetIncome.toFixed(0) }}M</span>
          <span class="stat-label">Total Net Income</span>
        </div>
        <div class="stat">
          <span class="stat-number">{{ averageBasicEPS.toFixed(2) }}</span>
          <span class="stat-label">Avg Basic EPS</span>
        </div>
        <div class="stat">
          <span class="stat-number">{{ averageDilutedEPS.toFixed(2) }}</span>
          <span class="stat-label">Avg Diluted EPS</span>
        </div>
      </div>

      <div class="timeline">
        <div v-for="scenario in sortedScenarios" :key="scenario.id" class="timeline-item">
          <div class="timeline-marker"></div>
          <div class="timeline-content">
            <div class="item-header">
              <h3>{{ scenario.name }}</h3>
              <span class="timestamp">{{ scenario.createdAt }}</span>
            </div>
            
            <div class="item-details">
              <div class="detail-row">
                <span class="label">Net Income:</span>
                <span class="value">${{ scenario.netIncome.toFixed(2) }}M</span>
              </div>
              <div class="detail-row">
                <span class="label">Basic Shares:</span>
                <span class="value">{{ scenario.basicShares.toFixed(2) }}M</span>
              </div>
              <div class="detail-row">
                <span class="label">Basic EPS:</span>
                <span class="value highlight">${{ scenario.results.basicEPS }}</span>
              </div>
              <div class="detail-row">
                <span class="label">Diluted EPS:</span>
                <span class="value highlight">${{ scenario.results.dilutedEPS }}</span>
              </div>
              <div class="detail-row">
                <span class="label">EPS Reduction:</span>
                <span class="value">{{ scenario.results.epsReduction }}%</span>
              </div>
            </div>

            <div v-if="scenario.notes" class="notes-section">
              <strong>Notes:</strong> {{ scenario.notes }}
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
  computed: {
    sortedScenarios() {
      return [...this.scenarios].reverse()
    },
    totalNetIncome() {
      return this.scenarios.reduce((sum, s) => sum + s.netIncome, 0)
    },
    averageBasicEPS() {
      if (this.scenarios.length === 0) return 0
      const total = this.scenarios.reduce((sum, s) => sum + parseFloat(s.results.basicEPS), 0)
      return total / this.scenarios.length
    },
    averageDilutedEPS() {
      if (this.scenarios.length === 0) return 0
      const total = this.scenarios.reduce((sum, s) => sum + parseFloat(s.results.dilutedEPS), 0)
      return total / this.scenarios.length
    }
  }
}
</script>

<style scoped>
.scenarios-history {
  width: 100%;
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.history-header h2 {
  color: #333;
  font-size: 1.5rem;
  margin: 0;
}

.btn-clear {
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-clear:hover {
  background: #ff5252;
  transform: translateY(-2px);
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 1.1rem;
}

.history-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 40px;
}

.stat {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.stat-label {
  display: block;
  font-size: 0.9rem;
  opacity: 0.9;
}

.timeline {
  position: relative;
  padding: 20px 0;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 10px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e0e0e0;
}

.timeline-item {
  display: flex;
  margin-bottom: 30px;
  position: relative;
}

.timeline-marker {
  width: 20px;
  height: 20px;
  background: white;
  border: 3px solid #667eea;
  border-radius: 50%;
  margin-top: 5px;
  margin-right: 20px;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.timeline-content {
  background: #f9f9f9;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  flex: 1;
  transition: all 0.3s ease;
}

.timeline-item:hover .timeline-content {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.item-header h3 {
  color: #333;
  font-size: 1.1rem;
  margin: 0;
}

.timestamp {
  font-size: 0.85rem;
  color: #999;
}

.item-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 15px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 8px;
  background: white;
  border-radius: 4px;
  font-size: 0.9rem;
}

.detail-row .label {
  color: #666;
  font-weight: 500;
}

.detail-row .value {
  color: #333;
  font-weight: 600;
}

.detail-row .value.highlight {
  color: #667eea;
}

.notes-section {
  background: white;
  padding: 12px;
  border-radius: 4px;
  border-left: 4px solid #667eea;
  font-size: 0.9rem;
  color: #555;
  margin-top: 12px;
}

@media (max-width: 768px) {
  .history-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .btn-clear {
    width: 100%;
  }

  .history-stats {
    grid-template-columns: 1fr 1fr;
  }

  .timeline::before {
    left: 5px;
  }

  .timeline-marker {
    width: 16px;
    height: 16px;
    margin-right: 15px;
  }

  .item-details {
    grid-template-columns: 1fr;
  }
}
</style>

<template>
  <div class="scenario-input">
    <h2>Create New Scenario</h2>
    <form @submit.prevent="submitForm">
      <div class="form-grid">
        <div class="form-group">
          <label for="scenarioName">Scenario Name</label>
          <input 
            v-model="form.name"
            type="text" 
            id="scenarioName"
            placeholder="e.g., Base Case"
            required
          >
        </div>

        <div class="form-group">
          <label for="netIncome">Net Income ($M)</label>
          <input 
            v-model.number="form.netIncome"
            type="number" 
            id="netIncome"
            placeholder="0.00"
            step="0.01"
            required
          >
        </div>

        <div class="form-group">
          <label for="basicShares">Basic Shares Outstanding (M)</label>
          <input 
            v-model.number="form.basicShares"
            type="number" 
            id="basicShares"
            placeholder="0.00"
            step="0.01"
            required
          >
        </div>

        <div class="form-group">
          <label for="stockOptions">Stock Options (M)</label>
          <input 
            v-model.number="form.stockOptions"
            type="number" 
            id="stockOptions"
            placeholder="0.00"
            step="0.01"
          >
        </div>

        <div class="form-group">
          <label for="optionPrice">Average Option Exercise Price ($)</label>
          <input 
            v-model.number="form.optionPrice"
            type="number" 
            id="optionPrice"
            placeholder="0.00"
            step="0.01"
          >
        </div>

        <div class="form-group">
          <label for="stockPrice">Current Stock Price ($)</label>
          <input 
            v-model.number="form.stockPrice"
            type="number" 
            id="stockPrice"
            placeholder="0.00"
            step="0.01"
          >
        </div>

        <div class="form-group">
          <label for="convertibleBonds">Convertible Bonds ($ equivalent shares in M)</label>
          <input 
            v-model.number="form.convertibleBonds"
            type="number" 
            id="convertibleBonds"
            placeholder="0.00"
            step="0.01"
          >
        </div>

        <div class="form-group">
          <label for="warrants">Warrants (M)</label>
          <input 
            v-model.number="form.warrants"
            type="number" 
            id="warrants"
            placeholder="0.00"
            step="0.01"
          >
        </div>

        <div class="form-group">
          <label for="restrictedStockUnits">Restricted Stock Units (M)</label>
          <input 
            v-model.number="form.restrictedStockUnits"
            type="number" 
            id="restrictedStockUnits"
            placeholder="0.00"
            step="0.01"
          >
        </div>

        <div class="form-group">
          <label for="notes">Notes</label>
          <textarea 
            v-model="form.notes"
            id="notes"
            placeholder="Add any notes about this scenario"
            rows="2"
          ></textarea>
        </div>
      </div>

      <div class="button-group">
        <button type="submit" class="btn btn-primary">Calculate & Save Scenario</button>
        <button type="button" @click="resetForm" class="btn btn-secondary">Reset</button>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: {
        name: '',
        netIncome: 0,
        basicShares: 0,
        stockOptions: 0,
        optionPrice: 0,
        stockPrice: 0,
        convertibleBonds: 0,
        warrants: 0,
        restrictedStockUnits: 0,
        notes: ''
      }
    }
  },
  methods: {
    submitForm() {
      const scenario = {
        ...this.form,
        results: this.calculateEPS()
      }
      this.$emit('scenario-added', scenario)
      this.resetForm()
    },
    resetForm() {
      this.form = {
        name: '',
        netIncome: 0,
        basicShares: 0,
        stockOptions: 0,
        optionPrice: 0,
        stockPrice: 0,
        convertibleBonds: 0,
        warrants: 0,
        restrictedStockUnits: 0,
        notes: ''
      }
    },
    calculateEPS() {
      // Basic EPS
      const basicEPS = this.form.basicShares > 0 
        ? this.form.netIncome / this.form.basicShares 
        : 0

      // Treasury stock method for options
      let dilutiveOptions = 0
      if (this.form.stockOptions > 0 && this.form.optionPrice > 0 && this.form.stockPrice > 0) {
        const proceedsFromExercise = this.form.stockOptions * this.form.optionPrice
        const sharesRepurchased = proceedsFromExercise / this.form.stockPrice
        dilutiveOptions = this.form.stockOptions - sharesRepurchased
      }

      // Total dilutive securities
      const dilutedShares = this.form.basicShares + 
                           dilutiveOptions + 
                           this.form.convertibleBonds + 
                           this.form.warrants + 
                           this.form.restrictedStockUnits

      // Diluted EPS
      const dilutedEPS = dilutedShares > 0 
        ? this.form.netIncome / dilutedShares 
        : 0

      return {
        basicEPS: basicEPS.toFixed(2),
        dilutedEPS: dilutedEPS.toFixed(2),
        basicShares: this.form.basicShares.toFixed(2),
        dilutedShares: dilutedShares.toFixed(2),
        dilutiveImpact: ((this.form.basicShares - dilutedShares) / this.form.basicShares * 100).toFixed(2),
        epsReduction: ((basicEPS - dilutedEPS) / basicEPS * 100).toFixed(2)
      }
    }
  }
}
</script>

<style scoped>
.scenario-input {
  margin-bottom: 40px;
}

.scenario-input h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-weight: 600;
  color: #555;
  margin-bottom: 6px;
  font-size: 0.9rem;
}

.form-group input,
.form-group textarea {
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.button-group {
  display: flex;
  gap: 10px;
  margin-top: 30px;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
  background: #f0f0f0;
  color: #333;
}

.btn-secondary:hover {
  background: #e0e0e0;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .button-group {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }
}
</style>

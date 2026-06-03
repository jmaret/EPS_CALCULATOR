<template>
  <div class="app">
    <header class="header">
      <h1>EPS & Diluted EPS Calculator</h1>
      <p class="subtitle">Calculate Basic and Diluted Earnings Per Share</p>
    </header>

    <main class="container">
      <div class="tabs">
        <button 
          v-for="tab in tabs" 
          :key="tab"
          :class="['tab-btn', { active: activeTab === tab }]"
          @click="activeTab = tab"
        >
          {{ tab }}
        </button>
      </div>

      <section v-if="activeTab === 'Calculator'" class="content">
        <scenario-input @scenario-added="addScenario" />
        <scenarios-list :scenarios="scenarios" @delete="deleteScenario" />
      </section>

      <section v-else-if="activeTab === 'Comparison'" class="content">
        <scenarios-comparison :scenarios="scenarios" />
      </section>

      <section v-else-if="activeTab === 'History'" class="content">
        <scenarios-history :scenarios="scenarios" @clear="clearHistory" />
      </section>
    </main>

    <footer class="footer">
      <p>&copy; 2024 EPS Calculator | Financial Analysis Tool</p>
    </footer>
  </div>
</template>

<script>
import ScenarioInput from './components/ScenarioInput.vue'
import ScenariosList from './components/ScenariosList.vue'
import ScenariosComparison from './components/ScenariosComparison.vue'
import ScenariosHistory from './components/ScenariosHistory.vue'

export default {
  components: {
    ScenarioInput,
    ScenariosList,
    ScenariosComparison,
    ScenariosHistory
  },
  data() {
    return {
      tabs: ['Calculator', 'Comparison', 'History'],
      activeTab: 'Calculator',
      scenarios: []
    }
  },
  mounted() {
    this.loadScenarios()
  },
  methods: {
    addScenario(scenario) {
      const id = Date.now()
      const newScenario = {
        id,
        ...scenario,
        createdAt: new Date().toLocaleString()
      }
      this.scenarios.unshift(newScenario)
      this.saveScenarios()
    },
    deleteScenario(id) {
      this.scenarios = this.scenarios.filter(s => s.id !== id)
      this.saveScenarios()
    },
    clearHistory() {
      if (confirm('Are you sure you want to clear all scenarios?')) {
        this.scenarios = []
        this.saveScenarios()
      }
    },
    saveScenarios() {
      localStorage.setItem('eps_scenarios', JSON.stringify(this.scenarios))
    },
    loadScenarios() {
      const saved = localStorage.getItem('eps_scenarios')
      if (saved) {
        this.scenarios = JSON.parse(saved)
      }
    }
  }
}
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  text-align: center;
  color: white;
  padding: 40px 20px 20px;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 2.5rem;
  margin-bottom: 8px;
  font-weight: 700;
}

.subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
}

.container {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 0 20px;
}

.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 2px solid rgba(255, 255, 255, 0.2);
}

.tab-btn {
  padding: 12px 24px;
  background: transparent;
  color: white;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 3px solid transparent;
  font-weight: 500;
}

.tab-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.tab-btn.active {
  border-bottom-color: white;
  background: rgba(255, 255, 255, 0.15);
}

.content {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  margin-bottom: 30px;
}

.footer {
  background: rgba(0, 0, 0, 0.2);
  color: white;
  text-align: center;
  padding: 20px;
  margin-top: auto;
}

@media (max-width: 768px) {
  .header h1 {
    font-size: 1.8rem;
  }

  .tabs {
    flex-direction: column;
  }

  .content {
    padding: 20px;
  }
}
</style>

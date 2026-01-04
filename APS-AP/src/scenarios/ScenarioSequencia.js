// src/scenarios/ScenarioSequencia.js
const BaseScenario = require("./BaseScenario");

class ScenarioSequencia extends BaseScenario {
  getDescription() {
    return "Resolver um problema de sequência lógica.";
  }

  getInitialState() {
    return { position: 0 };
  }

  evaluate(code) {
    // aqui futuramente entra o motor de avaliação
    return { success: true };
  }
}

module.exports = ScenarioSequencia;

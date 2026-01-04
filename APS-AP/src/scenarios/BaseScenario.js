// src/scenarios/ScenarioSequencia.js
class ScenarioSequencia {
    getInstructions() {
        return "Faça o robot mover-se até à bandeira usando instruções simples.";
    }

    getLearningGoals() {
        return [
            "Compreender sequência de comandos",
            "Executar ações passo a passo"
        ];
    }
}

module.exports = ScenarioSequencia;

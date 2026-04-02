document.addEventListener('DOMContentLoaded', function() {
    const diseaseSelect = document.getElementById('disease');
    const calculateBtn = document.getElementById('calculate');
    const resultsSection = document.getElementById('results');
    const errorSection = document.getElementById('error');
    const inheritanceSpan = document.getElementById('inheritance');
    const riskSpan = document.getElementById('risk');
    const offspringList = document.getElementById('offspring-list');

    // Populate disease dropdown
    Object.keys(diseaseDb).forEach(disease => {
        const option = document.createElement('option');
        option.value = disease;
        option.textContent = disease.charAt(0).toUpperCase() + disease.slice(1).replace(/([A-Z])/g, ' $1');
        diseaseSelect.appendChild(option);
    });

    calculateBtn.addEventListener('click', function() {
        const disease = diseaseSelect.value.trim().toLowerCase();
        const parent1 = document.getElementById('parent1').value;
        const parent2 = document.getElementById('parent2').value;

        // Hide previous results/error
        resultsSection.classList.add('hidden');
        errorSection.classList.add('hidden');

        if (!disease) {
            showError('Please select a disease.');
            return;
        }

        if (!(disease in diseaseDb)) {
            showError('Disease not found in database.');
            return;
        }

        const inheritance = diseaseDb[disease];
        inheritanceSpan.textContent = inheritance.charAt(0).toUpperCase() + inheritance.slice(1);

        const { risk, offspring } = calculateRisk(parent1, parent2, inheritance);

        offspringList.textContent = offspring.join(', ');

        riskSpan.textContent = risk.toFixed(0) + '%';
        riskSpan.className = 'risk'; // Reset class

        // Setup Punnett square
        setupPunnettSquare(parent1, parent2, offspring, inheritance);

        resultsSection.classList.remove('hidden');
    });

    function showError(message) {
        document.getElementById('error').textContent = message;
        errorSection.classList.remove('hidden');
    }

    function setupPunnettSquare(parent1, parent2, offspring, inheritance) {
        const gametes1 = getGametes(parent1);
        const gametes2 = getGametes(parent2);

        // Headers
        document.getElementById('p1-gamete1').textContent = gametes1[0];
        document.getElementById('p1-gamete2').textContent = gametes1[1];
        document.getElementById('p2-gamete1').textContent = gametes2[0];
        document.getElementById('p2-gamete2').textContent = gametes2[1];

        // Offspring cells - index order: 11,12,21,22 matches offspring[0-3]
        const cells = ['offspring11', 'offspring12', 'offspring21', 'offspring22'];
        cells.forEach((cellId, index) => {
            const cell = document.getElementById(cellId);
            const genotype = offspring[index];
            cell.textContent = genotype;

            // Color code based on status
            cell.classList.remove('affected', 'carrier', 'normal');
            
            const lowerGenotype = genotype.toLowerCase();
            if (inheritance === 'recessive') {
                if (lowerGenotype === 'aa') {
                    cell.classList.add('affected');
                } else if (lowerGenotype.includes('a') && lowerGenotype.includes('A')) {
                    cell.classList.add('carrier');
                } else {
                    cell.classList.add('normal');
                }
            } else { // dominant
                if (genotype.includes('A')) {
                    cell.classList.add('affected');
                } else {
                    cell.classList.add('normal');
                }
            }
        });
    }
});

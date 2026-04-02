const diseaseDb = {
    "cystic fibrosis": "recessive",
    "sickle cell anemia": "recessive",
    "tay-sachs disease": "recessive",
    "phenylketonuria": "recessive",
    "albinism": "recessive",
    "huntington's disease": "dominant",
    "marfan syndrome": "dominant",
    "achondroplasia": "dominant",
    "familial hypercholesterolemia": "dominant",
    "neurofibromatosis": "dominant"
};

function getGametes(genotype) {
    return [genotype[0], genotype[1]];
}

function calculateRisk(parent1, parent2, inheritance) {
    const gametes1 = getGametes(parent1);
    const gametes2 = getGametes(parent2);

    const offspring = [];

    for (let g1 of gametes1) {
        for (let g2 of gametes2) {
            offspring.push(g1 + g2);
        }
    }

    let affected = 0;

    for (let child of offspring) {
        if (inheritance === "recessive") {
            if (child.toLowerCase() === "aa") {
                affected += 1;
            }
        } else if (inheritance === "dominant") {
            if (child.includes("A")) {
                affected += 1;
            }
        }
    }

    const risk = (affected / 4) * 100;
    return { risk, offspring };
}

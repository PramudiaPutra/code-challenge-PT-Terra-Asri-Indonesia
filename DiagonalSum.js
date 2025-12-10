//Case 1: Unearthing the Philosopher's Stone

function calculateDiagonalSum(gridSize) {

    let layerSize = (gridSize - 1) / 2;
    let cornerValue = 1;
    let totalSum = 1;

    for (let layer = 1; layer <= layerSize; layer++) {
        let multiplier = 2 * layer;
    
        for (let corner = 0; corner < 4; corner++) {
            cornerValue += multiplier;
            totalSum += cornerValue;
        }
    }

    return totalSum;
}

console.log(calculateDiagonalSum(7));
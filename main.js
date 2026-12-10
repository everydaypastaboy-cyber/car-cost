function yearlyGasCost(fuel, kmPerYear, gasPrice) {
    const liters = kmPerYear / fuel;
    return Math.round(liters * gasPrice);
}

function readCar(n) {

    return {
        name: document.getElementById(`name${n}`).value,
        fuel: Number(document.getElementById(`fuel${n}`).value),
        km: Number(document.getElementById(`km${n}`).value),
        gas: Number(document.getElementById(`gas${n}`).value),
        tax: Number(document.getElementById(`tax${n}`).value),
        insurance: Number(document.getElementById(`insurance${n}`).value),
        inspection: Number(document.getElementById(`inspection${n}`).value),
        parking: Number(document.getElementById(`parking${n}`).value)
    };
}

function calcCost(car) {
    const gasCost = yearlyGasCost(car.fuel, car.km, car.gas);
    const inspectionCost = Math.round(car.inspection / 2);
    const parkingCost = car.parking * 12;
    const total = gasCost + car.tax + car.insurance + inspectionCost + parkingCost;

    return {
        gasCost : gasCost,
        inspectionCost: inspectionCost,
        parkingCost: parkingCost,
        total: total,
    };
}

function resultHTML(car, cost) {
    return `
        <h3>${car.name}</h3>
        <p>ガソリン代:${cost.gasCost.toLocaleString()}円</p>
        <p>自動車税:${car.tax.toLocaleString()}円</p>
        <p>自賠責保険:${car.insurance.toLocaleString()}円</p>
        <p>車検費用:${cost.inspectionCost.toLocaleString()}円</p>
        <p>駐車場代:${cost.parkingCost.toLocaleString()}円</p>
       <p><strong>年間の維持費 : ${cost.total.toLocaleString()}円</strong></p>
    `;
}

const button = document.getElementById("calc");
const result = document.getElementById("result");

button.addEventListener("click", () => {
    const car1 = readCar(1);
    const car2 = readCar(2);

    const cost1 = calcCost(car1);
    const cost2 = calcCost(car2);

    const diff = Math.abs(cost1.total -cost2.total);
    let message;
    if (cost1.total < cost2.total) {
        message = `${car1.name}のほうが年間で約${diff.toLocaleString()}円安いです。`;
    } else if (cost1.total > cost2.total) {
        message = `${car2.name}のほうが年間で約${diff.toLocaleString()}円高いです。`;
    } else {
        message = "両方の車の年間維持費は同じです。";
    }

    result.innerHTML = resultHTML(car1, cost1) + resultHTML(car2, cost2) + `<h2>${message}</h2>`;
});

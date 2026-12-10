function yearlyGasCost(fuel, kmPerYear, gasPrice){
    const liters = kmPerYear / fuel;
    return Math.round(liters * gasPrice);
}

const button = document.getElementById("calc");
const result = document.getElementById("result");

button.addEventListener("click", () => {
    const fuel = Number(document.getElementById("fuel").value);
    const km = Number(document.getElementById("km").value);
    const gas = Number(document.getElementById("gas").value);
    const tax =Number(document.getElementById("tax").value);
    const insurance = Number(document.getElementById("insurance").value);
    const inspection = Number(document.getElementById("inspection").value);
    const parking = Number(document.getElementById("parking").value);





const gasCost = yearlyGasCost(fuel, km, gas);
const inspectionCost = Math.round(inspection / 2);
const parkingCost = parking * 12;

const total = gasCost + tax + inspectionCost + parkingCost + insurance;

result.innerHTML = `
<p>ガソリン代: ${gasCost.toLocaleString()}円</p>
<p>自動車税: ${tax.toLocaleString()}円</p>
<p>任意保険: ${insurance.toLocaleString()}円</p>
<p>車検代: ${inspectionCost.toLocaleString()}円</p>
<p>駐車場代: ${parkingCost.toLocaleString()}円</p>
<h2>合計: ${total.toLocaleString()}円</h2>
`;
});


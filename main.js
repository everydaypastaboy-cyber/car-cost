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

    const cost = yearlyGasCost(fuel, km, gas);
    result.textContent = `年間ガソリン代：約${cost.toLocaleString()}円`;
});


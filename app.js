const BASE_URL = "https://currency-rate-exchange-api.onrender.com";
 
const dropDown = document.querySelectorAll(".drop-down select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const exchange = document.querySelector("form i");


window.addEventListener("load", () => {
    updateExchangeRate();
})

for(let select of dropDown){
    for (let code in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = code;
        newOption.value = code;
        if(select.name == "from" && code == "PKR"){
            newOption.selected = "selected";
        }
        else if(select.name == "to" && code == "USD"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) =>{
        update(evt.target);
    });
}

const update = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`
    let img = element.parentElement.querySelector("img");
    img.src = newSrc; 
};

btn.addEventListener("click",(evt) =>{
    evt.preventDefault();
    updateExchangeRate();
});

const updateExchangeRate =async () => {
    let amount = document.querySelector(".amount input");
    let amtValue = amount.value;
    if(amtValue == "" || amtValue < 1){
        amtValue = 1;
        amount.value = "1";
    }

    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}`;
    let response = await fetch(URL); 
    let data = await response.json();
    let rates = data["rates"][`${fromCurr.value.toLowerCase()}`];
    let rate = rates[`${toCurr.value.toLowerCase()}`];

    let finalAmount = rate * amtValue;
    console.log(finalAmount);
    msg.innerText = `${amtValue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};

exchange.addEventListener("click", () => {
    let fromValue = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = fromValue;
    update(toCurr);
    update(fromCurr);
    updateExchangeRate();
    console.log(toCurr.value, fromCurr.value);
});
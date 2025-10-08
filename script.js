const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json";

const selects = document.querySelectorAll(".select-container select");
const btn = document.querySelector("#btn");
const fromCurr = document.querySelector(".from div select");
const toCurr = document.querySelector(".to div select");
const msg = document.querySelector("#msg");



selects.forEach((select)=>{
    for (country in countryList){
        let newOpt = document.createElement("option");
        newOpt.innerText = country;
        newOpt.value = country;

        if((select.name==="from" && country==="USD") || (select.name==="to" && country==="INR")){
            newOpt.selected = "selected";
        }

        select.append(newOpt);
    }

    select.addEventListener("change",(evt) => {
        updateFlag(evt.target);
    })
});

const updateFlag = (element) => {
    let currencyCode = element.value;
    let countryCode = countryList[currencyCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

let updateMessage = async () => {
    // evt.preventDefault();
    let amount = document.querySelector("#inp");
    let amountVal = amount.value;

    if(amountVal == "" || amountVal < 1){
        amountVal = 1;
        amount.value = 1;
    }

    let promise = await fetch(BASE_URL);
    let res = await promise.json();
    let obj = res.usd;

    let ans = amountVal * obj[toCurr.value.toLowerCase()] / obj[fromCurr.value.toLowerCase()];
    msg.innerText = `${amountVal} ${fromCurr.value} =  ${ans.toFixed(5)} ${toCurr.value}`;
}

let rotateIcon = () => {
    let icon = document.querySelector("#icon");
    icon.classList.add("rotateIcon");
    
    setTimeout(()=>{
        icon.classList.remove("rotateIcon");
    },1500);
}

btn.addEventListener("click",(evt) => {
    evt.preventDefault();

    rotateIcon();
    updateMessage();
    
    // let icon = document.querySelector("#icon");
    // icon.classList.add("rotateIcon");
    // console.log(icon);
})

updateMessage();
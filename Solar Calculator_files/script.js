
function calculateSavings() {

    const radioButtons = document.querySelectorAll('input[type="radio"]');
    if (radioButtons[1].checked == true) {
        calculateElectricity();
    } else if(radioButtons[0].checked == true) {
    document.getElementById("results").style.display = "block";
    window.scrollBy(0, 650);

    const solararea = document.getElementById('solararea').value;



    let panelRate = 650 * solararea;
    let requiredPanel = solararea / 100;

    let dailyelecgen = solararea * 0.045;
    let monthlyelecgen = dailyelecgen * 30;
    let yearlyelecgen = monthlyelecgen * 12;
    let thirtyyearlyelecgen = yearlyelecgen * 30;
    let fortyelecgen = yearlyelecgen * 40

    let spaceReqText = document.getElementById("spaceReqText");
    spaceReqText.innerText = String(solararea) + " Sq. ft.";

    let systemSizeText = document.getElementById("systemSizeText");
    let systemCostText = document.getElementById("systemCostText");


    systemSizeText.innerText = toRuppee(requiredPanel) + " kW";
    systemCostText.innerText = "Rs. " + toRuppee(panelRate);  



    let dailyelecgentext = document.getElementById("dailyelecgen");
    let monthlyelecgentext = document.getElementById("monthlyelecgen");
    let annualelecgen = document.getElementById("annualelecgen");
    let yearelecgenmul = document.getElementById("yearelecgenmul");
    let fortyyearelecgenmul = document.getElementById("fortyyearelecgem");

    dailyelecgentext.innerText = toRuppee(dailyelecgen) + " Units";
    monthlyelecgentext.innerText = toRuppee(monthlyelecgen) + " Units";
    annualelecgen.innerText = toRuppee(yearlyelecgen) + " Units";
    yearelecgenmul.innerText = toRuppee(thirtyyearlyelecgen) + " Units";
    fortyyearelecgenmul.innerText = toRuppee(fortyelecgen) + " Units";



    //Savings part
    let monthlysaving = document.getElementById("monthlysaving");
    let annualsaving = document.getElementById("annualsaving");
    let lifetimesaving = document.getElementById("lifetimesaving");
    let fortyyearsavings = document.getElementById("fortyyearsaving");


    monthlysaving.innerText = toRuppee(monthlyelecgen * 8.75) + " ₹";
    annualsaving.innerText = toRuppee(yearlyelecgen * 8.75) + " ₹";
    lifetimesaving.innerText = toRuppee(thirtyyearlyelecgen * 8.75) + " ₹";
    fortyyearsavings.innerText = toRuppee(fortyelecgen * 8.75) + " ₹";


    let roi = parseInt(panelRate / (yearlyelecgen * 8.75));
    let roitext = document.getElementById("roitext");
    roitext.innerText = String(roi) + " Years";
    
    }
}


function calculateElectricity() {

    document.getElementById("results").style.display = "block";
    window.scrollBy(0, 650);

    let avgeleccostnumber = document.getElementById("avgeleccostnumber").value;

    const solarCalDivisor = 0.00146;
    let systemSize =  avgeleccostnumber * solarCalDivisor;

    let systemReqText = document.getElementById("systemSizeText");
    systemReqText.innerText = String(systemSize) + " kW";

    let systemCostText = document.getElementById("systemCostText");
    let totalSytemCost = 0;
    if (avgeleccostnumber < 700) {
        systemCostText.innerText = "Rs. 65,000";  
        totalSytemCost = 65000;
    } else {
        systemCostText.innerText = "Rs. " + toRuppee(systemSize * 65000);  
        totalSytemCost = systemSize * 65000;
    }


    const electricityCost = 4.75;

    let dailyUnits = (avgeleccostnumber/30) / electricityCost;
    let monthlyUnits = (avgeleccostnumber) / electricityCost;
    let annualUnits = (avgeleccostnumber * 12)  / electricityCost;
    let thirtyyearunits = (avgeleccostnumber * 360) / electricityCost;
    let fortyyearunits = (avgeleccostnumber * 480) / electricityCost;


    let dailyelecgentext = document.getElementById("dailyelecgen");
    let monthlyelecgentext = document.getElementById("monthlyelecgen");
    let annualelecgen = document.getElementById("annualelecgen");
    let yearelecgenmul = document.getElementById("yearelecgenmul");
    let fortyyearelecgenmul = document.getElementById("fortyyearelecgem");

    dailyelecgentext.innerText = toRuppee(dailyUnits) + " Units";
    monthlyelecgentext.innerText = toRuppee(monthlyUnits) + " Units";
    annualelecgen.innerText = toRuppee(annualUnits) + " Units";
    yearelecgenmul.innerText = toRuppee(thirtyyearunits) + " Units";
    fortyyearelecgenmul.innerText = toRuppee(fortyyearunits) + " Units";


    let monthlySaving = monthlyUnits * (electricityCost * 1.0276);
    let annualSaving = annualUnits * (electricityCost * 1.0276);
    let thirtyyearsaving = thirtyyearunits  * (electricityCost * 1.0276);
    let fortyyearsaving = fortyyearunits  * (electricityCost * 1.0276);


    console.log("Monthyl Saving", monthlyUnits * electricityCost);

    let monthlysaving = document.getElementById("monthlysaving");
    let annualsaving = document.getElementById("annualsaving");
    let lifetimesaving = document.getElementById("lifetimesaving");
    let fortyyearsavingtext = document.getElementById("fortyyearsaving");


    monthlysaving.innerText = toRuppee(monthlySaving) + " ₹";
    annualsaving.innerText = toRuppee(annualSaving) + " ₹";
    lifetimesaving.innerText = toRuppee(thirtyyearsaving) + " ₹";
    fortyyearsavingtext.innerText = toRuppee(fortyyearsaving) + " ₹";


    let roi = parseInt(totalSytemCost / annualSaving);
    let roitext = document.getElementById("roitext");
    roitext.innerText = String(roi) + " Years";

    let spaceReqText = document.getElementById("spaceReqText");
    spaceReqText.innerText = String(toRuppee(systemSize * 98.05)) + " Sq. ft.";
}

function closemodal() {
    document.getElementById("results").style.display = "none";
    hello();
}

function toRuppee(amount) {
    let a = parseFloat(amount.toFixed(2));
    let b = new Intl.NumberFormat('en-IN').format(String(a));
    return b;
}


function printPage() {
    document.getElementsByClassName("maincont")[0].style.display = "none";
    window.print();
    document.getElementsByClassName("maincont")[0].style.display = "block";

}




const rangeInput = document.getElementById('avgeleccost');
const numberInput = document.getElementById('avgeleccostnumber');

// Function to synchronize the number input with the range input
function syncInputs() {
  numberInput.value = rangeInput.value;
}

// Add event listeners to update the number input when the range input changes
rangeInput.addEventListener('input', syncInputs);

// Initial synchronization
syncInputs();


document.addEventListener('DOMContentLoaded', (event) => {
    // Get all radio buttons with the name 'options'
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    
    // Add event listener to each radio button
    radioButtons.forEach(radio => {
      radio.addEventListener('click', (event) => {
        // Handle the click event
        const alert21 = event.target.value;
        if(alert21 == "elelbill") {
            document.getElementById("sliderinputs").style.display = "flex";
            document.getElementById("solarareainput").style.display = "none";
        } else if (alert21 == "shadowarea") {
            document.getElementById("sliderinputs").style.display = "none";
            document.getElementById("solarareainput").style.display = "block";

        }
        // Additional logic here
      });
    });
  });

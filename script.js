const TAX_SLABS = [
    { upto: 400000, rate: 0 },
    { upto: 800000, rate: 0.05 },
    { upto: 1200000, rate: 0.10 },
    { upto: 1600000, rate: 0.15 },
    { upto: 2000000, rate: 0.20 },
    { upto: 2400000, rate: 0.25 },
    { upto: Infinity, rate: 0.30 }
];

let mode = "takehome";
let view = "monthly";

function formatINR(value){
    return "₹" + Math.round(value).toLocaleString("en-IN");
}

function calculateTax(income){

    let tax = 0;
    let previous = 0;

    for(const slab of TAX_SLABS){

        if(income <= previous) break;

        const taxable =
            Math.min(income, slab.upto) - previous;

        tax += taxable * slab.rate;

        previous = slab.upto;
    }

    tax *= 1.04;

    return tax;
}

function calculateSalary(fixedSalary){

    const monthlyBonus =
        Number(document.getElementById("monthlyBonus").value);

    const annualBonus =
        Number(document.getElementById("annualBonus").value);

    const pfPercent =
        Number(document.getElementById("pfPercent").value);

    const professionalTax =
        Number(document.getElementById("professionalTax").value);

    const employerIncluded =
        document.getElementById("employerPFIncluded").value === "yes";

    const totalEarnings =
        fixedSalary +
        annualBonus +
        (monthlyBonus * 12);

    const employeePF =
        fixedSalary * 0.5 * (pfPercent / 100);

    const employerPF =
        employerIncluded ? employeePF : 0;

    const taxableIncome =
        totalEarnings - employeePF;

    const incomeTax =
        calculateTax(taxableIncome);

    const takeHome =
        totalEarnings -
        incomeTax -
        employeePF -
        professionalTax;

    return {
        fixedSalary,
        totalEarnings,
        incomeTax,
        employeePF,
        employerPF,
        professionalTax,
        takeHome
    };
}

function reverseSalary(targetMonthly){

    let low = 0;
    let high = 50000000;

    while(high - low > 1){

        const mid = (low + high) / 2;

        const result = calculateSalary(mid);

        const monthlyTakeHome =
            result.takeHome / 12;

        if(monthlyTakeHome < targetMonthly){
            low = mid;
        }else{
            high = mid;
        }
    }

    return high;
}

function render(result){

    const results =
        document.getElementById("results");

    results.classList.remove("hidden");

    const monthlyMode =
        view === "monthly";

    const primaryValue =
        monthlyMode
        ? result.takeHome / 12
        : result.takeHome;

    document.getElementById("primaryValue")
        .innerText = formatINR(primaryValue);

    document.getElementById("taxValue")
        .innerText = formatINR(result.incomeTax);

    document.getElementById("employeePFValue")
        .innerText = formatINR(result.employeePF);

    document.getElementById("employerPFValue")
        .innerText = formatINR(result.employerPF);

    document.getElementById("taxRateValue")
        .innerText =
        ((result.incomeTax / result.totalEarnings) * 100)
        .toFixed(1) + "%";

    const total =
        result.totalEarnings;

    document.getElementById("takeHomeBar")
        .style.width =
        (result.takeHome / total * 100) + "%";

    document.getElementById("taxBar")
        .style.width =
        (result.incomeTax / total * 100) + "%";

    document.getElementById("pfBar")
        .style.width =
        (result.employeePF / total * 100) + "%";

    const rows = [
        ["Total Earnings", formatINR(result.totalEarnings)],
        ["Income Tax", formatINR(result.incomeTax)],
        ["Employee PF", formatINR(result.employeePF)],
        ["Professional Tax", formatINR(result.professionalTax)],
        ["Take Home", formatINR(result.takeHome)]
    ];

    document.getElementById("breakdownTable")
        .innerHTML =
        rows.map(r =>
            `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`
        ).join("");
}

document.getElementById("takeHomeMode")
.addEventListener("click", () => {

    mode = "takehome";

    document.getElementById("salaryInputGroup")
        .style.display = "block";

    document.getElementById("takeHomeInputGroup")
        .style.display = "none";

});

document.getElementById("requiredSalaryMode")
.addEventListener("click", () => {

    mode = "required";

    document.getElementById("salaryInputGroup")
        .style.display = "none";

    document.getElementById("takeHomeInputGroup")
        .style.display = "block";

});

document.getElementById("monthlyView")
.addEventListener("click", () => {
    view = "monthly";
});

document.getElementById("yearlyView")
.addEventListener("click", () => {
    view = "yearly";
});

document.getElementById("calculateBtn")
.addEventListener("click", () => {

    let result;

    if(mode === "takehome"){

        const salary =
            Number(document.getElementById("annualSalary").value);

        result = calculateSalary(salary);

    } else {

        const desired =
            Number(document.getElementById("desiredTakeHome").value);

        const requiredSalary =
            reverseSalary(desired);

        result = calculateSalary(requiredSalary);

        document.getElementById("primaryTitle")
            .innerText =
            "Required Annual Fixed Salary";
    }

    render(result);
});
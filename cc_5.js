const employees = [
    {
        name: "Emily",
        hourlyRate: 20,
        hoursWorked: 38
    },
    {
        name: "Sarah",
        hourlyRate: 25,
        hoursWorked: 45
    },
    {
        name: "Michael",
        hourlyRate: 18,
        hoursWorked: 42
    }
];

function calculateBasePay(rate, hours) {
    const baseHours = Math.min(hours, 40);
    return baseHours * rate;
}

function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        const overtimeHours = hours - 40;
        return overtimeHours * rate * 1.5;
    }

    return 0;
}

function calculateTaxes(grossPay) {
    const taxAmount = grossPay * 0.15;
    return grossPay - taxAmount;
}

function processPayroll(employee) {
    const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    const grossPay = basePay + overtimePay;
    const netPay = calculateTaxes(grossPay);

    return {
        name: employee.name,
        basePay: basePay,
        overtimePay: overtimePay,
        grossPay: grossPay,
        netPay: netPay
    };
}

console.log("Base Pay Test:", calculateBasePay(20, 45));
console.log("Overtime Pay Test:", calculateOvertimePay(20, 45));
console.log("Tax Test:", calculateTaxes(950));

for (let i = 0; i < employees.length; i++) {
    const payrollReport = processPayroll(employees[i]);
    console.log(payrollReport);
}
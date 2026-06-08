import { parentPort } from "worker_threads";

parentPort.on("message", (employees) => {
    // process payroll

    parentPort.postMessage(result);
});

parentPort.on("message", (employees) => {

    const payroll = employees.map(employee => {

        const salary = employee.basicSalary;

        const tax = salary * 0.10;
        const pension = salary * 0.08;

        let bonus;

        if (employee.performanceScore >= 90) {
            bonus = salary * 0.20;
        } else if (employee.performanceScore >= 75) {
            bonus = salary * 0.10;
        } else {
            bonus = salary * 0.05;
        }

        const netSalary = salary + bonus - tax - pension;

        return {
            ...employee,
            tax,
            pension,
            bonus,
            netSalary
        };
    });

    parentPort.postMessage(payroll);
});
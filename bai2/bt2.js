"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Job {
    type;
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loại công việc: ${this.type}`);
    }
}
class ParttimeJob extends Job {
    workingHour;
    constructor(type, hour) {
        super(type);
        this.workingHour = hour;
    }
    calculateSalary() {
        console.log(`Loại công việc: ${(this.workingHour * 30000).toLocaleString()}`);
    }
}
class FullTimeJob extends Job {
    salary;
    constructor(type, salary) {
        super(type);
        this.salary = salary;
    }
    calculateSalary() {
        return this.salary;
    }
    getSalary() {
        console.log(`Lương mặc định: ${this.salary.toLocaleString()}`);
    }
}
const partime = new ParttimeJob("Đầu bếp", 100);
const fulltime = new FullTimeJob("Đầu bếp", 10000000);
console.log("PartTime:");
partime.printType();
partime.calculateSalary();
console.log("FullTime:");
fulltime.printType();
fulltime.getSalary();
//# sourceMappingURL=bt2.js.map
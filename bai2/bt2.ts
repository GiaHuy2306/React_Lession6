abstract class Job {
    protected type: string;
    constructor(type: string) {
        this.type = type;
    }
    printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }

    abstract calculateSalary(): void;
}

class ParttimeJob extends Job {
    private workingHour: number;
    constructor(type: string, hour: number) {
        super(type);
        this.workingHour = hour;
    }
    calculateSalary(): void {
        console.log(`Loại công việc: ${(this.workingHour * 30000).toLocaleString()}`);
    }           
}

class FullTimeJob extends Job {
    protected salary: number
    constructor (type: string, salary: number) {
        super(type);
        this.salary = salary;
    }
    calculateSalary(): number {
        return this.salary;
    }
    getSalary(): void {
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

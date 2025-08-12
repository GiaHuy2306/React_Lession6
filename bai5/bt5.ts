interface changeSpeed {
    speedUp(): number;
    slowDown():number;
    stop(): number;
}

class Vehicle implements changeSpeed {
    private speed: number;
    constructor(speed: number) {
        this.speed = speed;
    }
    slowDown(): number {
        return this.speed - 1;
    }

    speedUp(): number {
        return this.speed + 1;
    }

    stop(): number {
        return this.speed - this.speed;
    }
}

const vehicle = new Vehicle(10);

console.log("Giảm tốc độ:");
console.log(vehicle.slowDown());

console.log("Tăng tốc độ:");
console.log(vehicle.speedUp());

console.log("Dừng lại:");
console.log(vehicle.stop());



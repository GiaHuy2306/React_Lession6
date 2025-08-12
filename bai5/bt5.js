"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    speed;
    constructor(speed) {
        this.speed = speed;
    }
    slowDown() {
        return this.speed - 1;
    }
    speedUp() {
        return this.speed + 1;
    }
    stop() {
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
//# sourceMappingURL=bt5.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * Math.pow(this.radius, 2);
    }
    calculatePerimeter() {
        return Math.PI * this.radius * 2;
    }
}
class Retangle {
    width;
    height;
    constructor(width, height) {
        this.height = height;
        this.width = width;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return (this.width + this.height) * 2;
    }
}
const circle = new Circle(6);
const retangle = new Retangle(2, 4);
console.log("Circle:");
console.log(circle.calculateArea().toFixed(2));
console.log(circle.calculatePerimeter().toFixed(2));
console.log("Retangle:");
console.log(retangle.calculateArea());
console.log(retangle.calculatePerimeter());
//# sourceMappingURL=bt4.js.map
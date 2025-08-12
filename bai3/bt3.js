"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Abstract class: không thể tạo đối tượng trực tiếp
class Shape {
    name;
    constructor(name) {
        this.name = name;
    }
    // Method thông thường: có sẵn logic
    getName() {
        return `This shape is: ${this.name}`;
    }
}
// Lớp con buộc phải cài đặt getArea()
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super("Circle");
        this.radius = radius;
    }
    getArea() {
        return Math.PI * this.radius ** 2;
    }
}
// Sử dụng
const rect = new Rectangle(5, 10);
console.log(rect.getName()); // "This shape is: Rectangle"
console.log(rect.getArea()); // 50
const circle = new Circle(3);
console.log(circle.getName()); // "This shape is: Circle"
console.log(circle.getArea()); // 28.27...
//# sourceMappingURL=bt3.js.map
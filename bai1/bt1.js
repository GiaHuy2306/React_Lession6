"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    name;
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Retangle extends Shape {
    width;
    height;
    constructor(width, height, name) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        console.log(`Chieu dài: ${this.width} - chiều rộng: ${this.height}`);
    }
}
const retangle = new Retangle(2, 4, "Hình chữ nhật");
console.log(retangle.getName());
console.log(retangle.getSize());
//# sourceMappingURL=bt1.js.map
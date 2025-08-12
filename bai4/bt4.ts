interface Geometry {
    calculateArea(): number;
    calculatePerimeter(): number;
}

class Circle implements Geometry {
    private radius: number;
    constructor(radius: number) {
        this.radius = radius;
    }
    calculateArea(): number {
        return Math.PI * Math.pow(this.radius, 2);  
    }

    calculatePerimeter(): number {
        return Math.PI * this.radius * 2;
    }
}

class Retangle implements Geometry {
    private width: number;
    private height: number;
    constructor (width: number, height: number) {
        this.height = height;
        this.width = width;
    }
    calculateArea(): number {
        return this.width * this.height;
    }

    calculatePerimeter(): number {
        return (this.width  +  this.height) * 2;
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


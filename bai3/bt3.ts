// Abstract class: không thể tạo đối tượng trực tiếp
abstract class Shape {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    // Abstract method: không có thân hàm
    abstract getArea(): number;

    // Method thông thường: có sẵn logic
    getName(): string {
        return `This shape is: ${this.name}`;
    }
}

// Lớp con buộc phải cài đặt getArea()
class Rectangle extends Shape {
    width: number;
    height: number;

    constructor(width: number, height: number) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }

    getArea(): number {
        return this.width * this.height;
    }
}

class Circle extends Shape {
    radius: number;

    constructor(radius: number) {
        super("Circle");
        this.radius = radius;
    }

    getArea(): number {
        return Math.PI * this.radius ** 2;
    }
}

// Sử dụng
const rect = new Rectangle(5, 10);
console.log(rect.getName());  // "This shape is: Rectangle"
console.log(rect.getArea());  // 50

const circle = new Circle(3);
console.log(circle.getName()); // "This shape is: Circle"
console.log(circle.getArea()); // 28.27...

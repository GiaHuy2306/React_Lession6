abstract class Shape  {
    protected name: string;
    constructor(name: string) {
        this.name = name;
    }
    abstract getSize(): void;

    getName(): string {
        return this.name;
    }
}

class Retangle extends Shape {
    private width: number;
    private height: number;
    constructor(width: number, height:  number, name: string) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize(): void {
        console.log(`Chieu dài: ${this.width} - chiều rộng: ${this.height}`);
    }
}

const retangle = new Retangle(2, 4, "Hình chữ nhật");

console.log(retangle.getName());
console.log(retangle.getSize());


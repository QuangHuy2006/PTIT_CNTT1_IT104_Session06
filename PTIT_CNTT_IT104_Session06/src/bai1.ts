interface Shape {
    name: string;
}
abstract class Shape implements Shape{
    name: string;
    constructor(name: string){
        this.name = name;
    }
    getName():string {
        return `Name: ${this.name}`
    }
    abstract getSize(): void;
}
class Rectangle extends Shape{
    width: number;
    height: number;
    constructor(width: number, height: number){
        super("Rectangle");
        this.width = width;
        this.height = height;
    }
    getSize(): number{
        return this.width * this.height;
    }
}
const shapes: Shape[] = [];
shapes.push(new Rectangle(5,6));
shapes.push(new Rectangle(2,3));
shapes.push(new Rectangle(1,4));

shapes.forEach(shape => {
    console.log(shape.getName());
    console.log("size: ", shape.getSize());
})

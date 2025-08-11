interface Geometry {
    calculateArea(): number;
    calculatePerimeter(): number;
}
class Circle implements Geometry{
    private radius: number;
    constructor(radius: number){
        this.radius = radius;
    }
    getRadius(): number{
        return this.radius;
    }
    calculateArea(): number {
        return 2 * 3.14 * this.getRadius();
    }
    calculatePerimeter(): number {
        return this.getRadius() * this.getRadius() * 3.14;
    }
}
class Rectangle2 implements Geometry {
    private width;
    private height;
    constructor(width: number, height: number){
        this.width = width; 
        this.height = height; 
    }
    getWidth(): number{
        return this.width;
    }
    getHeight(): number{
        return this.height;
    }
    calculateArea(): number {
        return this.getHeight() * this.getWidth();
    }
    calculatePerimeter(): number {
        return (this.getHeight() + this.getWidth()) * 2;
    }
}
const newCircle = new Circle(7);
const newRectangle = new Rectangle2(3, 4);
console.log("Circle:");
console.log("Area: ", newCircle.calculateArea());
console.log("Perimeter: ", newCircle.calculatePerimeter());
console.log("Rectangle:");
console.log("Area: ", newRectangle.calculateArea());
console.log("Perimeter: ", newRectangle.calculatePerimeter());


interface changeSpeed{
    speedUp(): number;
    speedDown(): number;
    stop(): number;
}
class Vehicle implements changeSpeed{
    private speed: number;
    constructor(speed : number){
        this.speed = speed;
    }
    getSpeed(): number{
        return this.speed;
    }
    speedUp(): number {
        let temp = this.getSpeed();
        temp += 10;
        return temp;
    }
    speedDown(): number {
        let temp = this.getSpeed();
        temp -= 10;
        return temp;
    }
    stop (): number {
        let temp = this.getSpeed();
        temp = 0;
        return temp;
    }
}
const vehicle = new Vehicle(40);
console.log("Speed after speedUp: ", vehicle.speedUp());
console.log("Speed after speedDown: ", vehicle.speedDown());
console.log("Speed after stop: ", vehicle.stop());

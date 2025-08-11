interface Animal {
  name: string;
  age: number;
  category: string;
  sound(): void;
  getDetails(): string;
  move(): void;
  feed(): void;
}

abstract class Animal implements Animal {
  name: string;
  age: number;
  category: string;
  foodType: string;

  constructor(name: string, age: number, category: string, foodType: string) {
    this.name = name;
    this.age = age;
    this.category = category;
    this.foodType = foodType;
  }

  getDetail(): string {
    return `Name: ${this.name}, Age: ${this.age}, Category: ${this.category}, Foodtype: ${this.foodType}`;
  }
  abstract Sound(): void;
  abstract Move(): void;
  abstract Feed(): void;
}
class Mammal extends Animal {
  furColor: string;
  constructor(name: string, age: number, foodType: string, furColor: string) {
    super(name, age, "Mammal", foodType);
    this.furColor = furColor;
  }
  Move(): void {
    console.log("Move: Run");
  }
  Sound(): void {
    console.log();
  }
  Feed(): void {
    console.log();
  }
  getfurColor(): void{
    console.log(this.furColor);
  }
}

class Bird extends Animal {
  wingSpan: number;
  constructor(name: string, age: number, foodType: string, wingSpan: number) {
    super(name, age, "Bird", foodType);
    this.wingSpan = wingSpan;
  }
  Move(): void {
    console.log("Move: Fly");
  }
  Sound(): void {
    console.log();
  }
  Feed(): void {
    console.log();
  }
}

class Reptile extends Animal {
  venomous: boolean;
  constructor(name: string, age: number, foodType: string, venomous: boolean) {
    super(name, age, "Reptile", foodType);
    this.venomous = venomous;
  }
  Move(): void {
    console.log("Move: Crawl");
  }
  Sound(): void {
    console.log();
  }
  Feed(): void {
    console.log();
  }
}
const animals: Animal[] = [];
animals.push(new Mammal("Seadog", 20, "fish", "gray"));
animals.push(new Bird("Eagle", 12, "meat", 32));
animals.push(new Reptile("python", 15, "animal", true));
animals.forEach((animal) => {
  console.log(animal.getDetail());
  console.log(animal.Move());
  console.log(animal.Sound());
});

interface Job {
  type: string;
}
abstract class Job implements Job {
  type: string;
  constructor(type: string){
    this.type = type;
  }
  printType(): string {
    return `Name: ${this.type}`;
  }
  abstract calculateSalary(): void;
}
class PartimeJob extends Job {
  workingHour: number;
  constructor(workinghour: number) {
    super("ParttimeJob");
    this.workingHour = workinghour;
  }
  calculateSalary(): number {
      return this.workingHour * 30000;
  }
}
class FulltimeJob extends Job {
  calculateSalary(): number {
      return 10000000; 
  }
}
const jobs: Job[] = [];
jobs.push(new PartimeJob(3));
jobs.push(new PartimeJob(2));
jobs.push(new FulltimeJob("FulltimeJob"));

jobs.forEach((job) => {
  console.log(job.printType());
  console.log("salary: ", job.calculateSalary());
});

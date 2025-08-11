class Student2 {
  private id: number;
  private name: string;
  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
  getId(): number {
    return this.id;
  }
  getName(): string {
    return this.name;
  }
  setName(newName: string){
    this.name = newName;
  }
}
const students2: Student2[] = [];
students2.push(new Student2(0, "Nguyen Van A"));
students2.push(new Student2(1, "Nguyen Van B"));
students2.push(new Student2(2, "Nguyen Van C"));
students2.push(new Student2(3, "Nguyen Van D"));
students2.push(new Student2(4, "Nguyen Van E"));
students2.push(new Student2(5, "Nguyen Van F"));
class Classroom2 {
  private classroom: Student2[] = [];
  showStudent() {
    this.classroom.forEach((student) => {
      console.log("ID: ", student.getId());
      console.log("Name: ", student.getName());
    });
  }
  addStudent(student: Student2) {
    this.classroom.push(student);
  }
  filterStudent(id: number): Student2[] {
    return this.classroom.filter((student) => student.getId() === id);
  }
  addStudentInClass(students2: Student2[]) {
    this.classroom.push(...students2);
  }
  removeStudent() {
    this.classroom.splice(0, 1);
  }
  editStudent(id: number) {
    this.classroom.forEach((student) => {
      if (student.getId() === id) {
        student.setName("Nguyen Van G");
      }
    });
  }
}
const classroom12 = new Classroom2();
classroom12.addStudent(students2[0]);
classroom12.addStudentInClass([students2[1], students2[2], students2[3]]);
classroom12.editStudent(0);
classroom12.showStudent();
classroom12.removeStudent();
classroom12.showStudent();

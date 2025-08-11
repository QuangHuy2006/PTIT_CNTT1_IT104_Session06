class Student {
    private id: number;
    private name: string;
    constructor(id: number, name: string){
        this.id = id;
        this.name = name;
    }
    getId(): number {
        return this.id;
    }
    getName(): string {
        return this.name;
    }
}
const students: Student[] = [];
students.push(new Student(0, "Nguyen Van A"));
students.push(new Student(1, "Nguyen Van B"));
students.push(new Student(2, "Nguyen Van C"));
students.push(new Student(3, "Nguyen Van D"));
students.push(new Student(4, "Nguyen Van E"));
students.push(new Student(5, "Nguyen Van F"));
class Classroom {
    private classroom: Student[] = [];
    showStudent(){
        this.classroom.forEach(student => {
            console.log("ID: ", student.getId());
            console.log("Name: ", student.getName());
        })
    }
    addStudent(student: Student){
        this.classroom.push(student);
    }
    filterStudent(id: number): Student[] {
        return this.classroom.filter(student => student.getId() === id);
    }
    addStudentInClass(students: Student[]){
        this.classroom.push(...students);
    }
}
const classroom1 = new Classroom();
classroom1.addStudent(students[0]);
classroom1.addStudentInClass([students[1], students[2], students[3]]);
classroom1.showStudent();
const classroom2 = new Classroom();
classroom2.addStudent(students[4]);
classroom2.addStudent(students[5]);
classroom2.showStudent();
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getInfor() {
        return `ID: ${this.id} - Tên Sinh Viên: ${this.name}`;
    }
}
let allStudent = [];
class Classroom {
    students = [];
    constructor(student = []) {
        this.students = student;
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        const search = this.students.find(s => s.getId() === id);
        if (search) {
            console.log(`Tìm thấy sinh viên ${search.getId()} | ${search.getName()}`);
        }
        else {
            console.log("Không tìm thấy sinh viên");
        }
    }
    addStudentInClass(studentId) {
        const index = allStudent.findIndex(s => s.getId() === studentId);
        const check = allStudent[index];
        if (check) {
            this.students.push(check);
            allStudent.splice(index, 1);
        }
        else {
            console.log("Không tìm thấy ID");
        }
    }
    showStudent() {
        this.students.forEach(s => {
            console.log(`${s.getInfor()}`);
        });
    }
    ;
}
allStudent.push(new Student("S01", "Nguyễn Văn A"), new Student("S02", "Trần Thị B"), new Student("S03", "Lê Văn C"), new Student("S04", "Phạm Văn D"), new Student("S05", "Võ Thị E"), new Student("S06", "Hoàng Văn F"));
const class1 = new Classroom();
const class2 = new Classroom();
class1.addStudentInClass("S01");
class1.addStudentInClass("S02");
class1.addStudentInClass("S03");
class2.addStudentInClass("S04");
class2.addStudentInClass("S05");
class2.addStudentInClass("S06");
console.log("=== Lớp 1 ===");
class1.showStudent();
console.log("=== Lớp 2 ===");
class2.showStudent();
console.log("=== allStudent sau khi chia lớp ===");
console.log(allStudent);
//# sourceMappingURL=bt6.js.map
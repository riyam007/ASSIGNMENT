const students = [
    {
        id : 1,
        name :'Rahul Patil',
        email:'rahul@gmail.com',
        course:'MERN stack',
        marks :85,
        city:'Pune',
        isActive:'true',
    },
    {
        id : 2,
        name : 'Priya sharma',
        email : 'priya2gmail.com',
        course : 'Java',
        marks :92,
        city : 'Mumbai',
        isActive : 'true',
    },
    {
        id : 3,
        name : 'Amit Deshmukh',
        email : 'amit@mail.com',
        course : 'python',
        marks : 65,
        city : 'Pune',
        isActive: 'true',
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    }
]
/* display all students using loop*/~
for(let i = 0; i < students.length; i++){
    console.log(students[i].id + "|" + students[i].name + "|" + students[i].email + "|"
        + students[i].course + "|" + students[i].marks + "|"+ students[i].city + "|" 
        + students[i].isActive + "|" );
}
/* display students name ,email and course name*/
const studentSummary = students.map((student) => {
       return { name: student.name,
        email: student.email,
        course: student.course,
       };
    }
);
console.log(studentSummary);

/* students who have choosen MERN stack*/
const studentStack = students.filter((student)=>student.course === "MERN stack");
console.log(studentStack);

/*students having marks > 75*/
const Score = students.filter((student)=> student.marks > 75);
console.log(Score);

/*accessing id -3*/
const find_id = students.find((student) => student.id === 3);
console.log(find_id);

/*display marks in descending order*/
const descendingorder = [...students].sort((a,b) => b.marks - a.marks);
console.log(descendingorder);

/*all names in uppercase*/
const uppercase = students.map((student)=> student.name.toUpperCase());
console.log(uppercase);
function calculate() {
    const name = document.getElementById("studentName").value;
    const assgn1 = Number(document.getElementById("assignment1").value);
    const assgn2 = Number(document.getElementById("assignment2").value);
    const exam = Number(document.getElementById("finalExam").value);
    const assignmentAverage = (assgn1 + assgn2) / 2;
    const finalGrade = (assignmentAverage * 0.4) + (exam * 0.6)
    const haspassed = finalGrade >= 70;
    const isExcellent = haspassed && exam > 90;
    const output = `<p><strong>Name:</strong>${name}</p>
    <p><strong>Final Grade:</strong>${finalGrade.toFixed(1)}</p>
    <p><span class"${haspassed? 'passed':'failed'}">${haspassed?'Yes':'No'}</span></p>
    <p><strong>Excellent:</strong>${isExcellent?'Yes':'No'}</p>`;
    document.getElementById("output").innerHTML = output;
    console.log("student Name:",name);
    console.log("Final Grade:", finalGrade.toFixed(1));
    console.log("passed:", haspassed);
    console.log("Excellent Performance:", isExcellent);

    
}
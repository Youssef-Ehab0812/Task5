let student=[{name:"youssef",mathgra:95,englishgra:90,sciencegra:85,},
            {name:"abadeer",mathgra:80,englishgra:98,sciencegra:86,},
            {name:"ehab",mathgra:77,englishgra:19,sciencegra:80,}]

let countA=0 ,countB=0 ,countC=0 ,countD=0;
let summath=0 , sumenglish=0 , sumscience =0;
let grade;
let highestAvg=0 , highestStudent="" , lowestAvg=0 , lowestStudent="";

console.log("Student Report:");
for(let i =0 ; i<student.length ; i++){

    if(student[i].mathgra==null){
        console.log(`warning: ${student[i].name} has missing Math grade, treat it as 0.`);
        student[i].mathgra=0
    }

    if(student[i].englishgra==null){
        console.log(`warning: ${student[i].name} has missing English grade, treat it as 0.`);
        student[i].englishgra=0
    }

    if(student[i].sciencegra==null){
        console.log(`warning: ${student[i].name} has missing Science grade, treat it as 0.`);
        student[i].sciencegra=0
    }

    let total=student[i].mathgra+student[i].englishgra+student[i].sciencegra
    let average=total/3
    summath+=student[i].mathgra
    sumenglish+=student[i].englishgra
    sumscience+=student[i].sciencegra

    if(average>=90){
         grade="A"
         countA++
    }else if(average>=75&&average<90){
         grade="B"
         countB++
    }else if(average>=60&&average<75){
         grade="C"
         countC++
    }else if(average<60){
         grade="D"
         countD++
    }
    if(i===0){
        lowestAvg=average;
        lowestStudent=student[i].name;
    }
    
    if (average > highestAvg) {
        highestAvg = average;
        highestStudent = student[i].name;
    }

    
    if (average < lowestAvg) {
        lowestAvg = average;
        lowestStudent = student[i].name;
    }


    console.log(`name : ${student[i].name} | total : ${total} | average : ${average} | grade : ${grade}`);
    if(grade==="D"){
        console.log(`Warning: ${student[i].name} needs improvement!`); 
    }
}

console.log("Class report:");
console.log(`Highest Student: ${highestStudent} | Average: ${highestAvg}`);
console.log(`Lowest Student: ${lowestStudent} | Average: ${lowestAvg}`);
console.log(`Average Math Grade: ${summath/student.length}`);
console.log(`Average English Grade: ${sumenglish/student.length}`);
console.log(`Average Science Grade: ${sumscience/student.length}`);
console.log(`Number of students in each grade \n A: ${countA}, B: ${countB}, C: ${countC}, D: ${countD}`);
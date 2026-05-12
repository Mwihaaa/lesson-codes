//if..elseif..else
let age=-1;
if(age<0){
    console.log('invalid age')
}else if(age<18){
    console.log('you are a minor')
}
else if(age>18 && age<20){
    console.log('you are an adult but cant drink alcohol')
}else{
    console.log('you are an adult and can drink alcohol')
}

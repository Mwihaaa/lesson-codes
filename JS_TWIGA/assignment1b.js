let amount=600;
if(amount>=10000){
    console.log('20%discount')
}else if(amount>=5000 && amount<=9999){
    console.log('10%discount')
}else if(amount >=1000 && amount <=4999){
    console.log('5%discount')
}else{
    console.log('no discount available')
}
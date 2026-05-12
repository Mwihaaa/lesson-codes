function numberAnalysis(num){
    //check the square of number
     let square=num**2
     console.log(square)
     //check if num is odd or even using modulus
     if (num %2==0){
        console.log('even number')
     }else {
        console.log('oddnumber')
     }
}
numberAnalysis(5)
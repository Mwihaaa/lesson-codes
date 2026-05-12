fun main(){
    numbers()
    digits()
}
//for loop
fun numbers(){
    for (number in 1..20)
    
    if (number %2==0){
        println("$number even")
    }else{
        println("$number odd")
    }
}
//while loop
fun digits(){
    var digit: Int=0
    while(digit >1 && digit<20)
    digit=digit+1
    if (digit %2==0){
        println("$digit even")
    }else{
        println("$digit odd")
    }
}
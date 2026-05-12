//logical and comparison opperators
fun main(){
    val num=101
    if (num<=0 || num>100){
        println("invalid input")
    }else if (num<=30){
        println("fail")
    }else if(num >30 && num<=50){
        println("Better")
    }else if(num >50 && num<=80){
        println("well done")
    }else if(num>80){
        println("Genius")
    }
}
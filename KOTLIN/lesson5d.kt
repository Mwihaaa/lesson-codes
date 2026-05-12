//error handling

fun main(){
    try {
        val division=67/0
        println("$division")
    }
    catch(e:ArithmeticException) {
        println("cannot be divided by zero")
    }
}
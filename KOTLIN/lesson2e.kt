//when is used to check for range
fun main(){
    val marks: Int=-10
    when(marks){
        in 1..30 -> println("your marks are &marks - fail")
        in 31..50-> println("your marks are $marks -average")
        in 50..80-> println("your marks are $marks-good")
        else-> println("excelent")

    }
}
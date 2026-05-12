//inheritance
 open class Animal{
    fun eat(){
        println("an animal can eat")
    }
} //end of class
class Dog :Animal() {
    fun bark(){
        println("a dog can bark")
    }
}// end of class

fun main(){
    val mydogobject=Dog()
    mydogobject.bark()
    mydogobject.eat()
}

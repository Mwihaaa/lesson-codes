// class is a blueprint of creating an object
class person{
    //attributes
    val age=39
    val name="malombe"
    //member functions(behaviour)
    fun speak(){
        println("a person $name can speak")
    }//end
    fun walk(){
        println("a person $name can walk")
    }
}//end class

fun main(){
    //create an object out of the class
    val myObject=person()
    //access methods and attributes of the object
    myObject.speak()
    myObject.walk()
    println(myObject.name)

}

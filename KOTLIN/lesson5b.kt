// find the area oa a rectangle using oop approach
class area{
    // atttributes
    val length=20
    val width=33
    // member function sor methods
    fun calculate_area(){
        val Area=length*width
        println("the area $Area")
    }
}
fun main(){
    //create an object out of the classes
    val myAreaobject=area()
    //access the methods in the object
    myAreaobject.calculate_area()
}             
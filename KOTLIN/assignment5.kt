//area of a triangle using oop
class triangle{
    val base=21
    val height=3
    val p=50
    val r=50
    val t=10

    fun triangle(){
        val triangle=0.5*base*height
        println("area $triangle")
    }

    fun simpleinterest(){
        val interest=p*r*t*0.01
        println("sinmple interest is $interest")

    }
}
fun main(){
    val myAreaobject=triangle()
    myAreaobject.simpleinterest()
    myAreaobject.triangle()
    
    
}




     
    
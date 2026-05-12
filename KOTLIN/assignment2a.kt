fun main(){
    val username:String="admin"
    val password:String="12345678"
    val Blocked:Boolean=false
    
    if ((username=="admin" || username=="manager") && password.length>=8 &&  !Blocked){
        println("login successful")
    }else{
        println("log in failed")
    }
}
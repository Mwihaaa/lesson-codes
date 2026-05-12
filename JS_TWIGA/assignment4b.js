const average=function(mark1,mark2,mark3){
        
        let sum=mark1+mark2+mark3
        let average=sum/3
        console.log(average)
        if (average<0){
            console.log('invalid average')
        }else if (average >100){
            console.log('invalid average')
        } else if (average >=70){
            console.log ('A')
        }else if (average>=60 && average<70){
            console.log('B')
        }else if(average>=50 && average <60){
            console.log('c')
        }else {
            console.log('Fail')
        }
}
average(30,30,30)
average(50,60,40)
average(65,72,58)
average(-500,-400,-300)
average(300,400,500)





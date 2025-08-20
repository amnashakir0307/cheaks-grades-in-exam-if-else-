var percentage = prompt("cheak your grade with percentage")
var obtained_number = prompt("write your obtained number")
if (percentage < 100  ){
    
if(percentage >=80){
document.write ("<h2 style='font-size:xx_larger';'>mark sheet</h2>"+ "<br>"+"total markes : 900" +"<br>"+ "obtained marks"  + obtained_number + "<br>" + "percentage " + percentage+"%"+"<br>"+"grade : A" +"<br>"+"remarkes : excellent")
}else if (percentage <=80 ){
    document.write ("<h2 style='font-size:xx_larger';'>mark sheet</h2>"+ "<br>"+"total markes : 900" +"<br>"+ "obtained marks"  + obtained_number + "<br>" + "percentage " + percentage +"%"+"<br>"+"grade : B " +"<br>"+"remarkes :good no bad ")
}
else if (percentage <=50 ){
    document.write ("<h2 style='font-size:xx_larger';'>mark sheet</h2>"+ "<br>"+"total markes : 900" +"<br>"+ "obtained marks"  + obtained_number + "<br>" + "percentage " + percentage +"%"+"<br>"+"grade : C " +"<br>"+"remarkes :need improvment ")
}else if (percentage >=40 ){
    document.write ("<h2 style='font-size:xx_larger';'>mark sheet</h2>"+ "<br>"+"total markes : 900" +"<br>"+ "obtained marks"  + obtained_number + "<br>" + "percentage " + percentage +"%"+"<br>"+"grade : fail " +"<br>"+"remarkes :need mooore improvemnt")
}else if( percentage >100){
       document.write("cheak again")
}
else{
    document.write("cheak again")
}

}
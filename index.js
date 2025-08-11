// window.alert("hellow Sam");

// document.write(37);

// document.getElementById('para').innerHTML="Hellow Sam";


// var a=10;
// var b=20;    //GLOBAL VARIABLE

// document.getElementById('para').innerHTML=a+b;

// if (true){
//     var x=100;
// }
// if (true){
//     var y=200;
//     document.getElementById('para1').innerHTML=y;  //can access
// }

// document.getElementById('para1').innerHTML=x;
// document.getElementById('para2').innerHTML=y;   //can't access


// var age=17;
// if (age>18){
//     document.getElementById('para').innerHTML="He is Eligible to vote";
// }

// else if(age<18){
//     document.getElementById('para1').innerHTML="He is Not Eligible to vote";
// }

// else{
//     document.getElementById('para1').innerHTML="He is Eligible to vote"
// }

// var age=19;
// var weight=160;
// if(age>18){
//     if(weight<120){
//         document.getElementById('para1').innerHTML="He can jump";
//     }
//     else{
//         document.getElementById('para1').innerHTML="Extra ropes will be added";
//     }
// }

// else{
//     document.getElementById('para1').innerHTML="He can jump";
// }

// var mn=3;
// switch(mn){
//     case 1:
//         document.getElementById('para1').innerHTML="january";
//         break;

//         case 2:
//         document.getElementById('para1').innerHTML="February";
//         break;

//         case 3:
//         document.getElementById('para1').innerHTML="March";
//         break;

//         default:
//         document.getElementById('para1').innerHTML="Invalid Input";
//         break;
// }


// for(let i=1;i<=10;i++){
//     document.getElementById('para1').innerHTML+=i+" ";
// }

// const Array=["Sam","Shalini","Samyutha","Sham"];
// document.getElementById('para1').innerHTML=Array[2];

// function add(a,b){
//     return a+b;
// }

// var a=10;
// var b=20;
// var c=add(a,b);
// document.getElementById('para1').innerHTML=c;

while(true){
    var a=parseInt(prompt("Enter the first number"));
    var b=parseInt(prompt("Enter the second number"));
    var op=prompt("Enter the operator");
    var res;
    if(op==='+'){
        res=a+b;
        document.getElementById('output').innerHTML+='output is '+res;
        break;
    }
    else if(op==='-'){
        res=a-b;
        document.getElementById('output').innerHTML+='output is '+res;
        break;
    }
    else if(op==='*'){
        res=a*b;
        document.getElementById('output').innerHTML+='output is '+res;
        break;
    }
    else if(op==='/'){
        res=a/b;
        document.getElementById('output').innerHTML+='output is '+res;
        break;
    }
    else{
        res='invalid op';
    }
    console.log("output",+res);
}
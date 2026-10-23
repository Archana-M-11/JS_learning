var read=require('readline-sync')

 const a=read.question('enter the two numbers: ')
 const b=read.question('')
console.log(a,b)
if(a>b)
{
    console.log(a+' is larger')
}
else if(a===b){        //=== checks content and obj same..that is string or int 
    console.log(a+" equals to "+b)
}
else{
    console.log(b+' is larger ')
}
// == only cecks whter contents are same that is '123 ' and 123 will return TRUE for ==....
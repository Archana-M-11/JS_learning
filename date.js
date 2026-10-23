var fdate=new Date()
console.log('hiii')
for(i=0;i<1000;i++)
{
    console.log('mid')
}
console.log('end')
var diff=new Date()-fdate
console.log(diff)


function longtask(millSecond)
{
    dt=new Date()
    while(new Date()-dt<millSecond)
    {

    }
}
console.log('started')
longtask(4000)
console.log('end')
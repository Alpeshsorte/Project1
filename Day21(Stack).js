// let arr=[1,2,45,1,2,55,9,8,76,6,6]
// let num=[]

// for(let i=0;i<=arr.length-1;i++)
// {
//     if(!num.includes(arr[i]))
//     {
//        num.push(arr[i])
//     }
// }

// console.log(num)

let alpha=[1,2,3,1,5,2,6,5,7]
console.log(alpha)
let stack=[]
// let tp=stack.length-1
// console.log(tp)
while(alpha.length>0)
{
     let el=alpha.pop() 

     if(!stack.includes(el))
     {
         stack.push(el)
     }

}
for(let k=stack.length-1 ;k>=0;k--)
{
   let el= stack.pop()
   alpha.push(el)
}

// console.log(stack.reverse())
console.log(alpha)
console.log(stack)



function makeOdinal(num){
let arr=["th","st","nd","rd"]
if((num>=11 && num<=20) || num==0 || num%10 >=4 || num%10==0)
{
    return num+arr[0]
}else if(num%10==1)
{
    return num+arr[1]
}else if(num%10==2)
{
    return num+arr[2]
}else if(num%10==3)
{
    return num+arr[3]
}

}

for(let i=0;i<=100;i++)
{
    console.log(makeOdinal(i))
}

// 15. We have the following arrays :
// color = ["Blue ", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow "];
// o = ["th","st","nd","rd"]
// Write a JavaScript program to display the colors in the following way :
// "1st choice is Blue ."
// "2nd choice is Green."
// "3rd choice is Red."
// - - - - - - - - - - - - -
// Note : Use ordinal numbers to tell their position.

let color = ["Blue ", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow "];

for(let i=0;i<=color.length-1;i++){

  console.log(`${makeOdinal(i+1)} choice is ${color[i]}` )

}

// 16. Write a JavaScript program to find the leap years in a given range of years.

// 17. Write a JavaScript program to shuffle an array.
// let arr=[2,4,5,76,4,2,46,43,45,]
// for(let i=arr.length-1;i>0;i--){
//     let j=Math.floor(Math.random()*(i+1));
//     let temp=arr[i]
//     arr[i]=arr[j]
//     arr[j]=temp
// }
// console.log(arr)




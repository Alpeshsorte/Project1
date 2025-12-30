// binary search algorithm without using sorting method


// let arr=[1,2,3,4,6,7,8,9,12,13,15,18,19,23,25,26,28,29,30,32,35]
// let p1=0
// let p2=arr.length-1
// let mid=Math.floor((p2+p1)/2)
// let search=28
// let flag=false
// let one=true
// console.log(arr)
// while(!(p1+1==p2) ){
//     console.log("p1-",p1,"mid-",mid,"p2-", p2)
//     console.log(arr[p1],arr[mid],arr[p2])
//    if(arr[mid]==search|| search==arr[p1] || search==arr[p2])
//    {
//        flag=true
//        break
//    }else if((search<arr[p1] || search>arr[p2])&& one){
//     one=false   
//     break
//    }else if(search>arr[mid]){
//        p1=mid
//        mid=Math.floor((p2+p1)/2)
//    }else if(search<arr[mid]){
//        p2=mid
//        mid=Math.floor((p2+p1)/2)
//    }
// }
// if(flag)
// {
//     console.log("elemnt is prensent ")
// }else{
//     console.log("element is not present")
// }



// binary serach using the sorting method  and i will used in bild method for sorting that is 
// arr.sort((a,b))=>a-b);----- sort in increaing order
// arr.sort((a,b))=>b-1);---- sort in decending order

// let arr=[1,2,3,4,5,68,7,54,24,56,45]
// arr.sort((a,b)=>a-b);
// let s1=0
// let s2=arr.length-1
// let mid=Math.floor((s1+s2)/2)
// let search=54
// let flag=false
// let one=true
// console.log(arr)
// while(!(s1+1==s2)){
//     console.log("s1:-"+s1,"mid:-"+mid,"s2:-"+s2)
//     console.log(arr[s1],arr[mid],arr[s2])
//     if(arr[s1]==search || arr[mid]==search || arr[s2]==search){
//         flag=true
//         break
//     }else if(search<arr[s1] || search>arr[s2] && one){
//         one=false
//         break
//     }else if(search>arr[mid]){
//         s1=mid
//         mid=Math.floor((s1+s2)/2)
//     }else if(search<arr[mid]){
//         s2=mid
//         mid=Math.floor((s1+s2)/2)
//     }
// }
// if(flag){
//     console.log("element is present")
// }else{
//     console.log("element  not is present")
// }
let arr = [1,2,3,4,5,6];
 
function myFilter(arr, callback){
    let output = [];
    for(let i=0;i<arr.length;i++){
        if(callback(arr[i])){
            output.push(arr[i]);
        }
    }
    return output;
}
function isEven(num){
    return num % 2 === 0;
}
console.log(myFilter(arraay, isEven));
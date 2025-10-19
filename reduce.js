let array1 = [1,2,3,4,5,6];
function myReduce(arr, callback, initialValue){
    let accumulator = initialValue;

    for(let i=0; i< arr.length; i++){
        accumulator = callback(accumulator,arr[i]);
    }
    return accumulator;
}
function sum(a, b){
    return a+b;
}
console.log(myReduce(array1, sum, 0));
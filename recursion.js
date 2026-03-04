const fibs = (num) => {
    const sequence = [0, 1];
    for(let i = 2; i < num; i++){
        sequence.push(sequence[i-1] + sequence[i-2]);
    }
    return sequence;
}

const fibsRec = (num) => {
    if (num === 1) return [0];
    if (num === 2) return [0, 1];

    const prevSequence = fibsRec(num - 1);
    return [...prevSequence, prevSequence[prevSequence.length - 1] + prevSequence[prevSequence.length - 2]];
}

const mergeSort = (arr) => {
    if(arr.length <= 1) return arr;

    function helper(start, end){
        
        if(end - start <= 1) return arr.slice(start, end); 

        const mid = Math.trunc((start + end) / 2);
        const left = helper(start, mid);
        const right = helper(mid, end);

        const merged = [];
        let i = 0, j = 0;

        while(i < left.length && j < right.length){
            if(left[i] <= right[j]){
                merged.push(left[i++]);
            } else {
                merged.push(right[j++]);
            }
        }
        while(i < left.length){
            merged.push(left[i++]);
        }
        while(j < right.length){
            merged.push(right[j++]);
        }
        
        return merged;
    }
    
    return helper(0, arr.length);
}

console.log(fibsRec(8));

console.log(mergeSort([4,3,1]));
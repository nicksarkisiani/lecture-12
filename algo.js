var romanToInt = function(s) {
    const romanDict = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000
    };


    const arr = s.split("")

    return arr.reduce((prev, curr, index) => {
        if(romanDict[curr] < romanDict[arr[index + 1]]) {
            prev += romanDict[arr[index + 1]] - romanDict[curr] - romanDict[arr[index+1]]
        } else {
            prev += romanDict[curr]
        }
        return prev
    }, 0);

};
console.log(romanToInt("XXI"))
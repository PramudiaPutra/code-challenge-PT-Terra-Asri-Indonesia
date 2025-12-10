// Case 4: Unveiling the Secrets of Self-Numbers
function sumSelfNumber() {

    let sum = 0;

    for (let i = 1; i < 5000; i++) {
        let isSelfNum = isSelfNumber(i);
        console.log("number: %s (%s)", i, isSelfNum);

        //check if current number is self-number
        if (isSelfNum) {
            sum += i;   //add the number of self-number
        }
    }

    return sum;

}

//check if the number is self number or not
function isSelfNumber(number) {

    let digits = countDigit(number);
        
    //calculate the maximum possible sum of number digit
    let maxDigitSum = 9 * digits;

    //find the nearest and lowest generator for the number
    let pos = number - maxDigitSum;
    if (pos < 1) pos = 1; //generator cannot be lower than 1
    
    //iterate every possible generator that will generate the number
    for (let n = pos; n < number; n++) {
        if (d(n) === number) return false; //generator is found (not self-number)
    }

    return true; //generator not found (self-number)
}

//count how many digit does the number have
function countDigit(number) {

    let digitCount = 0;

    while (number > 0) {
        digitCount++;
        number = (number / 10) | 0; //remove a digit on each iteration
    }

    return digitCount;
}

//calculates the sum of a number and its digits (generator function)
function d(n) {

    let sum = n;

    while (n > 0) {
        sum += n % 10;      //add digit value in the current iteration
        n = (n / 10) | 0;   //remove a digit on each iteratoin
    }

    return sum;
}

console.log(sumSelfNumber());
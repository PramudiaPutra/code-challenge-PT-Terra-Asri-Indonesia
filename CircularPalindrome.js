//Case 3:  The Never ending Palindrome Quest

function isCircularPalindrome(word) {

    word = word.toLowerCase();
    let size = word.length;

    if (size < 2) {
        return false;
    }

    for (let i = 0; i < size; i++) {

        let frontSlice = word.slice(0, size - i);
        let backSlice  = word.slice(size - i, size);
        let combineWord =  backSlice + frontSlice;

        console.log("front slice: %s, back slice: %s, combined word [%s]: %s", frontSlice, backSlice, i + 1, combineWord);

        let isPalindrome = checkpalindrome(combineWord);

        console.log("is palindrome: %s", isPalindrome);

        if (isPalindrome) {
            return true;
        }
    }

    return false;
}

function checkpalindrome(word) {

    let size = word.length;

    for(let i = 0; i < size / 2; i++) {
        let head = word[i];
        let tail = word[size - 1 - i]
        console.log("head: %s; tail: %s", head, tail);

        if (head != tail) {
            return false;
        }
    }

    return true;
}

console.log(isCircularPalindrome("mAlAyAlaM"));
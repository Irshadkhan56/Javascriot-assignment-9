function addition(){
    return 3 + 5;

}
console.log(addition());




function integer(num = 7){
    if(num % 2 === 0){
        console.log("even");
        
    }else{
        console.log("odd");
        
    }
}






function celsiusToFahrenheit(celsius) {
  return celsius * 1.8 + 32;
}

console.log(celsiusToFahrenheit(0)); 



function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}

console.log(fullName("Ali", "Khan")); // Ali Khan







function squareNumber(num) {
  return num * num;
}

console.log(squareNumber(4)); // 16







function countVowels(str) {
  let count = 0;
  str = str.toLowerCase();

  for (let char of str) {
    if ("aeiou".includes(char)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("Hello"));




function maxOfThree(a, b, c) {
  let max = a;

  if (b > max) max = b;
  if (c > max) max = c;

  return max;
}

console.log(maxOfThree(3, 9, 5)); // 9




function reverseString(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log(reverseString("abc")); // cba




function isPalindrome(word) {
  word = word.toLowerCase();
  let reversed = word.split("").reverse().join("");
  return word === reversed;
}

console.log(isPalindrome("Madam")); // true





function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5)); // 120





function largestNumber(arr) {
  let max = arr[0];

  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

console.log(largestNumber([3, 7, 2, 9])); // 9





function evenNumbers(arr) {
  let evens = [];

  for (let num of arr) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  return evens;
}

console.log(evenNumbers([1,2,3,4])); // [2,4]





function sumArray(arr) {
  let sum = 0;

  for (let num of arr) {
    sum += num;
  }
  return sum;
}

console.log(sumArray([1,2,3])); // 6






function calculateDiscount(price, discountPercent) {
  let discountAmount = (price * discountPercent) / 100;
  return price - discountAmount;
}

console.log(calculateDiscount(100, 20)); // 80




function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000);
}

console.log(generateOTP()); // Example: 4821





function countWords(sentence) {
  return sentence.trim().split(/\s+/).length;
}

console.log(countWords(" Hello world ")); // 2



function calculateGrade(marks) {
  if (marks >= 90) return "A";
  else if (marks >= 75) return "B";
  else if (marks >= 50) return "C";
  else return "Fail";
}

console.log(calculateGrade(82)); // B





function canVote(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}

console.log(canVote(17)); // Not Eligible

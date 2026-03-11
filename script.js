function main() {

let answer = prompt('Are you wearing an ID?').toLowerCase();
let answer2 = prompt('Are you a student?').toLowerCase();
let answer3 = prompt('Are you a senior citizen?').toLowerCase();
let answer4= prompt('Enter your quiz score 1-100').toLowerCase();
let answer5 = prompt ('Choose A, B or C').toLowerCase();
let answer6 = prompt('Enter your name').toLowerCase();
let answer7 = prompt('Enter a name with 6 characters ONLY and no spaces').toLowerCase();
let answer8 = prompt('Enter a password').toLowerCase();

if (answer == 'yes') {
    document.getElementById('main').innerHTML = 'You can enter the club';
}

if (answer2 == 'yes' || answer3 == 'yes') {
    document.getElementById('main2').innerHTML = 'You get a discount';
} else if (answer2 == 'no' || answer3 == 'no') {
    document.getElementById('main2').innerHTML = 'You do not get a discount';
} 

if (answer4 >= 90) {
    document.getElementById('main3').innerHTML = 'Excellent!';
}
else if (answer4 >= 75 && answer4 < 90) {
    document.getElementById('main3').innerHTML = 'Good job!';
}
else if (answer4>=60 && answer4 < 75) {
    document.getElementById('main3').innerHTML = 'You passed!';
}
else {
    document.getElementById('main3').innerHTML = 'You need to review';
}

switch (answer5) {
    case 'a':
        document.getElementById('main4').innerHTML = '1 GB for 1 Day';
        break;
    case 'b':
        document.getElementById('main4').innerHTML = '5 GB for 7 Days';
        break;
    case 'c':
        document.getElementById('main4').innerHTML = '10 GB for 30 Days';
        break;
}


for (let i = 0; i < answer6.length; i++) { 
    if (answer6[i] === 'a' || answer6[i] === 'e' || answer6[i] === 'i' || answer6[i] === 'o' || answer6[i] === 'u') {
        document.getElementById('main5').innerHTML = "Your name has " + [i]  + " vowel/s in it.";
    }
}

if (answer7.length == 6) {
    let isValid = true;
    for (let i = 0; i < answer7.length; i++) {
        if (answer7[i] == ' ') {
            isValid = false;
            break;
        }
    }
    if (isValid) {
        document.getElementById('main6').innerHTML = 'Valid Username';
    } else {
        document.getElementById('main6').innerHTML = 'Must not contain spaces';
    }
} else {
    document.getElementById('main6').innerHTML = 'Your name must be 6 characters';
}

let correctPassword = "Grade9JS";
let attempts = 0;

while (attempts < 3) {
    if (answer8 == correctPassword) {
        document.getElementById('main7').innerHTML = 'Password is correct';
        break;
    } else {
        attempts++;
        if (attempts < 3) {
            answer8 = prompt('Incorrect password. You have ' + (3 - attempts) + ' attempts left. Please try again').toLowerCase();
        } else {
            document.getElementById('main7').innerHTML = 'You have exceeded the maximum number of attempts';
        }
    }
}
}
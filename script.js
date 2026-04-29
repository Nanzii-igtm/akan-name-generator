const maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
const femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"];

// Event listener listens to any action that the user does
// event.preventDefault() is used to stop the form from submitting and refreshing the page, allowing us to handle the form data with JavaScript instead.    
document.getElementById("akanForm").addEventListener("submit", function(e) {
    event.preventDefault();
    
    // Get user input values
    const birthdate = document.getElementById("birthdate").value; 
    const gender = document.querySelector('input[name="gender"]:checked');
    // checked will return the selected button - it would return male evn if female is picked
    const resultDiv = document.getElementById("result");
    
    // Send an  Alert if gender not selected
    if (!gender) {
        alert("Please select your gender!");
        return;
    }
 
    // only input realistic dates
    // if converting the date to a number failed then the date will be invalid
    // javascript validates real calendar dates, isNaN checks if the date is valid
    // if you put a leap year date on a non-leap year print invalid date
      const date = new Date(birthdate);
      if (isNaN(date.getTime())) {
        alert("Invalid date format. Please enter a valid date.");
        return;
      }

    //   Extract day, month, and year from the date object
    const DD = date.getDate();
    const MM = date.getMonth() + 1; // JS months are 0-11
    const YYYY = date.getFullYear();
    
    //Validate if day lies from 1-31, month 1-12
    if (DD < 1 || DD > 31) {
        alert("Invalid date: Day must be between 1 and 31");
        return;
    }
    if (MM < 1 || MM > 12) {
        alert("Invalid date: Month must be between 1 and 12");
        return;
    }
    
    // Validate year to be between 1900 and current year
    if (YYYY < 1900 || YYYY > new Date().getFullYear()) {
        alert("Invalid date: Year must be between 1900 and the current year");
        return;
    }

    // Calculate day of week
    // math.floor is used to round down to the nearest whole number and remove decimals
    // CC is the century (first two digits of the year), YY is the year within the century (last two digits)
        // YY- extract the last 2 digits as it would give the wrong year if we use full year
    const CC = Math.floor(YYYY / 100);
    const YY = YYYY % 100;
    
    // calcuate what day of the week a date was
    // converts year, month and day into numbers and ensures the result is a whole number
    // determines the day of the week for the user's birthdate using Zeller's Congruence 
    const dayOfWeek = Math.floor( 
        ( (CC/4) - 2*CC - 1 + (5*YY/4) + (26*(MM+1)/10) + DD ) % 7
    );
    
    // Handle negative values for dayOfWeek
    // you may get a negative numbers outside 0-6
    // adding 7 pushes it into that range and if it is negative it will be positive
    // the second modulo ensures that if the result is 7, it wraps back to 0 and if it is too big it goes down
    const d = ((dayOfWeek % 7) + 7) % 7;
    
    // Get Akan name
    const akanName = gender.value === "male"? maleNames[d] : femaleNames[d];
    
    //Display result 
    resultDiv.textContent = `Your Akan name is ${akanName}! You were born on a ${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d]}.`;
    resultDiv.classList.add("show");
});

// Clear form and hide result
// dollar sign enables you to add an element in a string
    document.getElementById("clearBtn").addEventListener("click", function() {
    document.getElementById("akanForm").reset();
    document.getElementById("result").classList.remove("show");
    document.getElementById("result").textContent = "";
});
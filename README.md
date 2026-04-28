# Akan Name Generator

#### By Nanu Kagezi
#### Moringa School - IP2 JavaScript Week 4

## Description
The Akan Name Generator is a web application that takes a user's birthday and gender, then calculates and displays their Akan name. Akan names are derived from Ghanian culture where children are given names based on the day of the week they were born. This project uses HTML, CSS, and JavaScript to implement the day-of-week formula and DOM manipulation.

## Setup/Installation Requirements
* Clone this repository to your desktop: git clone https://github.com/Nanzii-igtm/akan-name-generator
* Navigate to the top level of the directory: cd Akan-Name-Generator
* Open index.html in your browser or use Live Server in VS Code
* No additional dependencies or servers required

## Live Site
View site here: https://nanzii-igtm.github.io/akan-name-generator/

## Behavior Driven Development (BDD)

| Behavior | Input Example | Output Example |
| --- | --- | --- |
|  The User enters a valid birthdate and selects male gender | Date: 1995-09-21, Gender: Male | Your Akan name is Kofi! You were born on a Thursday. |
| User enters a valid birthdate and selects female gender | Date: 1995-09-21, Gender: Female | Your Akan name is Afua! You were born on a Friday. |
| User submits form without selecting gender | Date: 1995-09-21, Gender: None | Alert: "Please select your gender" |
| User enters an invalid day > 31 | Date: 2020-02-32 | Alert: "Invalid date: Day must be between 1 and 31" |
| User enters an invalid month > 12 | Date: 2020-13-15 | Alert: "Invalid date: Month must be between 1 and 12" |
| User enters a year in the future | Date: 3029-09-21 | Alert: "Please enter a valid year between 1900 and 2026" |
| User enters no date | Date: Empty | Browser validation: "Please fill out this field" |
| User clicks Clear button after getting result | Click Clear | Form resets, result section hides |

## Known Bugs
* No known bugs at this time. Tested on Chrome and Firefox.

## Technologies Used
* HTML5 - Page structure and form elements
* CSS3 - Styling, layout, and responsive design  
* JavaScript - Form validation, date calculation, DOM manipulation
* Git - Version control
* GitHub Pages - Deployment

## Support and Contact Details
If you run into any issues or have questions, ideas or concerns, please contact me at your.email@example.com

## License
MIT License

Copyright (c) 2026 *Your Name Here*

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
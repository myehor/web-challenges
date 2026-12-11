console.clear();

/*
1. Create the data for a small social media post. Create a constant variable for each data point listed below:
	- a title for the post
	- text content for the post
	- the number of likes the post has received
	- the user who created the post
	- a boolean called `isReported` to indicate whether the post has been reported
*/

// --v-- write your code here --v--

let postTitle = 'Kleine Schritte, große Veränderungen!';
let postText = 'Jeder neue Tag bietet die Möglichkeit, etwas Neues zu lernen und sich weiterzuentwickeln. Wichtig ist nicht, wie schnell man sein Ziel erreicht, sondern dass man niemals aufhört, daran zu arbeiten. Erfolg entsteht durch Geduld, Motivation und kontinuierliche Verbesserung.';
let numberOfLikes = 5600;
const userName = 'Manuel Neuer';
let isReported = true;

// --^-- write your code here --^--

/*
2. Log all variables to the console. Then increase the number of likes by one and log the updated like count. Modify your code from step 1 if necessary.
*/

// --v-- write your code here --v--
console.log (postTitle);
console.log (postText);
console.log (numberOfLikes);
console.log (userName);
console.log (isReported);

numberOfLikes++;

console.log (numberOfLikes);
// --^-- write your code here --^--

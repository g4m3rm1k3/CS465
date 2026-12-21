# CS 465 Module Eight Readme


## Architecture

Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).
Why did the backend use a NoSQL MongoDB database?

There were 3 different types of fronent development. Classic HTML with linked CSS, javascript. Thesea are static pages served from the backend. Any changes are manual changes. There were templates rendered with handlebars. These are dymanically generated on the backend and served to the client as a single static webpage. If data changes the HTML render is changed dynamically. Angular uses components, these are fully javascript object that manipulate the DOM and create dynmic web pages on the Clients PC. Only Javascript is sent to the user. In the express backened each page is served individually, while in Angular all pages are sent in one request sitting in memory waiting for actions to update. The backend used Mongo as a preference. Its a dynamic BSON (Json like) document model that works well with web applications. 


## Functionality

How is JSON different from Javascript and how does JSON tie together the frontend and backend development pieces?
Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.
Json is Javascript Object Notation, created by Douglas Crawford, also famouse for javascipt the bad parts. Its a way of communicating data. JSON does not really tie the front end and backend together, but request are made and sent in a json format, and node uses json to declare dependencies and other data like script npm run etc. 
I refacted the full front end to use handlebars as the links were broken when I was trying to manually test it. 

## Testing

Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.

Methods are class members that add functionality. Endpoints are data points that serve a purpose, literrally, it could ruturn a webpage, or it could return data, or it can take a requiest such as post, edit, delete. More commonly called with a GET method. Security is protecting the endpoints CIA (confidentiality, Integrity, and Authorisation), we used localstorage to hold jwt as we swtiched pages, but there is always a trade off. 

Reflection

How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?
I have learned more about Angular than I have known before, my professional goals are exactly to rebuild my current Rust/typescript application in .net and angular, thus the skills I have learned will help me become more marketable in my future career of tech startup. 
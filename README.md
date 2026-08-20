# CS 465 Full Stack Development – Travlr Getaways

## Project Overview

Travlr Getaways is a full stack web application developed throughout CS 465. The project includes a customer-facing website and a separate administrative single-page application (SPA). The application uses Express and Node.js for the server, MongoDB and Mongoose for data storage, a RESTful API for communication between the frontend and backend, and Angular for the administrative interface.

In the final stages of development, authentication and security features were added to protect administrative functionality. Registered users can log in and receive a JSON Web Token (JWT), which is required when performing protected operations such as adding, editing, or deleting trip information.

## Architecture

### Frontend Development

Throughout the project, I worked with several approaches to frontend development, including Express HTML templates, JavaScript, and an Angular single-page application.

The customer-facing portion of Travlr uses Express to serve web content. This approach relies on the server to handle routes and provide the appropriate content to the browser. JavaScript is also used throughout the application to provide functionality and allow the different parts of the application to communicate.

The administrative portion of Travlr uses Angular to create a single-page application. The SPA differs from the traditional Express approach because Angular can dynamically update the interface without requiring the browser to reload an entirely new page for every action. The administrative application uses components for features such as displaying trips, adding trips, editing trips, and logging in. This creates a more interactive experience and makes it easier to organize the frontend into reusable pieces.

Using both approaches helped me understand the differences between server-rendered applications and modern client-side SPAs. Express is useful for delivering traditional web pages, while Angular provides a more dynamic interface for administrative tasks.

### Why MongoDB Was Used

The backend uses MongoDB, which is a NoSQL database. MongoDB was a good choice for Travlr because the application's trip and user information can be represented naturally as document-based data. MongoDB documents are also similar in structure to the JSON objects used throughout the rest of the application.

Mongoose provides another layer between the Node.js application and MongoDB by allowing schemas and models to define how application data should be structured. For example, the application uses models to represent trip and user information. This made it straightforward to retrieve, create, update, and delete information through the REST API.

The flexibility of a NoSQL database also works well with a JavaScript-based full stack application because data can move between MongoDB, the Express API, and Angular without requiring extensive conversion between different data formats.

## Functionality

### JSON and JavaScript

JSON stands for JavaScript Object Notation. Although JSON resembles the syntax of a JavaScript object, the two serve different purposes. JavaScript is a programming language that contains variables, functions, conditions, application logic, and other executable instructions. JSON is a data format used to represent and exchange structured information.

JSON ties together the frontend and backend portions of Travlr. The Angular administrative application sends HTTP requests to the REST API. The Express backend processes those requests and communicates with MongoDB through Mongoose. The API then returns information to the frontend as JSON.

For example, requesting trip information through the API returns trip objects containing values such as the trip code, name, length, start date, resort, price per person, image, and description. Angular can then use that JSON data to display the trips in the administrative interface.

### Refactoring and Reusable Components

Refactoring was important as the project developed because functionality that originally existed in larger or repeated sections of code could be separated into reusable pieces.

One example is the Angular administrative application. Instead of putting all of the trip display functionality into one large page, the application uses reusable components such as the trip listing and trip card components. The TripCard component can represent individual trip information while the trip listing can reuse that component for multiple trips.

The application also separates data access into services. Rather than having every Angular component independently implement its own HTTP communication, the trip data service provides a centralized location for communicating with the REST API.

Authentication was also separated into its own functionality. The authentication service handles login information and JWT storage, while the JWT interceptor can add the authentication token to appropriate HTTP requests. This avoids repeating authentication code throughout every component that needs to communicate with a protected endpoint.

Reusable UI components and services provide several benefits. They reduce duplicated code, improve consistency, make debugging easier, and make future changes more efficient. If the behavior of a reusable component or service needs to change, the change can often be made in one location instead of modifying the same logic throughout the application.

## Testing

Testing the application required understanding how HTTP methods, API endpoints, and authentication work together.

An API endpoint identifies a resource or operation available through the backend. Travlr includes endpoints such as `/api/trips` and `/api/trips/:tripCode`. Different HTTP methods determine what action is performed against those endpoints.

The application uses:

* **GET** to retrieve trip information.
* **POST** to create a new trip.
* **PUT** to update an existing trip.
* **DELETE** to remove a trip.

For example, a GET request to `/api/trips` retrieves the list of trips, while a GET request containing a specific trip code retrieves one matching trip. POST, PUT, and DELETE requests modify the application's stored data.

Testing became more complicated after authentication was added because it was no longer enough to verify that an endpoint performed the correct database operation. I also needed to verify whether the user was authorized to perform that operation.

The application provides `/api/register` and `/api/login` endpoints for authentication. User passwords are not stored directly. Instead, the user model creates a random salt and stores a derived password hash. After successful authentication, the application generates a JWT that expires after one hour.

The trip retrieval endpoints remain available without authentication, but the POST, PUT, and DELETE operations are protected. These requests require an Authorization header containing a valid Bearer token. The server verifies the JWT before allowing the requested operation to continue. A request without a valid token receives an HTTP 401 response instead of being allowed to modify the database.

I used Postman to test this process. Testing included registration, login, receiving and using a JWT, performing authenticated requests, and intentionally making a protected request without a token to confirm that unauthorized access was rejected. I also tested the frontend behavior to confirm that administrative controls were only available after authentication and that logging out removed the stored token.

This process demonstrated that testing security requires checking both successful and unsuccessful cases. A secure application should not only perform correctly when valid information is provided; it should also reject invalid credentials and unauthorized requests appropriately.

## Reflection

CS 465 helped me understand how the individual technologies involved in web development connect to form a complete full stack application. Earlier programming courses often focused on individual concepts or technologies, but this project required me to think about the entire path that information takes through an application.

One of the most valuable things I learned was how the frontend, REST API, backend logic, and database communicate. An action in the Angular interface can generate an HTTP request, which is processed by an Express route and controller, passed to MongoDB through a Mongoose model, and then returned to the frontend as JSON. Understanding that complete process has made full stack applications much easier for me to visualize and troubleshoot.

I also gained practical experience with Node.js, Express, Angular, MongoDB, Mongoose, RESTful APIs, JSON, CRUD operations, HTTP methods, reusable components, and application security. Implementing authentication introduced additional concepts including password hashing, Passport authentication, JSON Web Tokens, Bearer authentication, HTTP interceptors, and protecting API endpoints.

The debugging and testing process was also valuable. Full stack development can involve problems at several different layers, so I became more comfortable determining whether an issue originated in the frontend, an API request, backend logic, authentication, or the database.

These skills will help me become a more marketable candidate because I now have experience building and securing an application across the entire technology stack. Rather than only understanding individual technologies, I have experience connecting them together into a functional application. Travlr Getaways also gives me a completed portfolio project that demonstrates my experience with frontend development, backend development, databases, REST APIs, authentication, security, testing, and debugging.

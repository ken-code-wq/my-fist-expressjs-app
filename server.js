// This file sets up a basic Express.js server

// Import the Express module
const express = require('express');

// Create an instance of the Express application
const app = express();

// Define the port that the server will listen on
const PORT = process.env.PORT || 3000;

// Define a route for the root URL
// The request and response objects are passed to the callback function
app.get('/', (req, res) => {
  // Send a response to the client with the message 'Hello World!'
  res.send('Hello World!');
});

// Start the server and make it listen for incoming requests on the defined port
// The callback function is called when the server is successfully running
app.listen(8080, () => {
  console.log('Server is running on http://localhost:8080');
});

// Additional route for demonstration
app.get('/about', (req, res) => {
  res.send('This is the about page');
});

// Another route for demonstration
app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  res.send(`User ID: ${userId}`);
});

// Route with query parameters
app.get('/search', (req, res) => {
  const query = req.query.q;
  res.send(`Searching for: ${query}`);
});

// Please so does it mean that each route can have its own logic and response?
// Yes, exactly! Each route can have completely different logic, parameters, and responses.
// This flexibility is one of the key features of Express.js routing.

// Let's also add a 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).send('Page not found');
});


// Please let me try to implement for 401 Unauthorized
app.use((req, res) => {
    res.status(401).send('Unauthorized');
});

// Note: The order of middleware matters. These error handlers should be defined after all your routes.
// Also, keep in mind that middleware runs in the order it's defined, so place error handlers at the end.
// The 401 handler will only be reached if no previous route matched and no 404 occurred.
// This is a basic example - in a real application, you'd want to implement proper authentication logic.
// For example, you might check for a valid token or session before allowing access to certain routes.
// You could also create a dedicated authentication middleware that checks for valid credentials before allowing access to protected routes.
// This middleware could be applied to specific routes that require authentication.
// For example, you might have a /protected route that requires authentication, and you'd apply your auth middleware there.
// The middleware approach allows you to keep authentication logic centralized and reusable across multiple routes.

// Wait so how can I access these routes ?
// You can access them by visiting the URLs in your browser or using tools like curl or Postman.
// For example:
// - http://localhost:3000/ (root route)
// - http://localhost:3000/about (about route)
// - http://localhost:3000/user/123 (user route with ID)
// - http://localhost:3000/search?q=hello (search route with query parameter)
// - http://localhost:3000/notfound (404 route)


// Oh okay that makes sense. Do you prefer I use postman or insomnia?
// Both are great tools! Postman has a more polished UI and is very popular,
// while Insomnia is more modern and open-source. Choose based on your preference.
// They both support environment variables, request collections, and have good plugin ecosystems.
// For API development, I'd recommend starting with either tool - they're both excellent choices.

// How do I change the port number from 3000 to something else?
// You can change the port number by modifying the value in the app.listen() call on line 15.
// For example, to use port 8080, change it to: app.listen(8080, () => {
//   console.log('Server is running on http://localhost:8080');
// });


// so instead of returning a text can I return JSON data?
// Yes! You can use res.json() to send JSON responses.

// Okay so how do I do computations?
// You can perform computations in your route handlers and then send the results as JSON.
// For example, you could calculate something and return it as a JSON object.

// Okay so what project do you think I should do. give me 10 from easy to hardest, so that I can sort of track my progress:
// 1. Simple Calculator API (easy) - Basic math operations
// 2. Todo List API (easy) - CRUD operations for tasks
// 3. Weather Data API (medium) - Fetch and display weather information
// 4. Blog API (medium) - Create, read, update, delete blog posts
// 5. User Management System (medium-hard) - User registration, login, permissions
// 6. E-commerce API (hard) - Products, orders, payments
// 7. Social Media Feed (hard) - Posts, comments, likes
// 8. Real-time Chat API (hard) - WebSocket connections
// 9. Task Scheduler API (hard) - Automated task management
// 10. Full-Featured REST API (very hard) - Complete CRUD with validation, authentication, and testing


// Okay now give me a brief explanation of what each of these projects would teach me in terms of Express.js concepts? And also like timelines for it:
// 1. Simple Calculator API (easy) - Routing, request handling, basic JSON responses (1-2 days)
// 2. Todo List API (easy) - CRUD operations, middleware, request validation (2-3 days)
// 3. Weather Data API (medium) - API integration, async/await, error handling (3-4 days)
// 4. Blog API (medium) - Database integration (if using MongoDB/SQL), authentication basics (4-5 days)
// 5. User Management System (medium-hard) - Authentication, sessions, password hashing (5-7 days)
// 6. E-commerce API (hard) - Complex routing, payment integration, security practices (1-2 weeks)
// 7. Social Media Feed (hard) - Real-time features, database relationships, pagination (2 weeks)
// 8. Real-time Chat API (hard) - WebSocket implementation, real-time communication (1-2 weeks)
// 9. Task Scheduler API (hard) - Background jobs, cron scheduling, database optimization (1-2 weeks)
// 10. Full-Featured REST API (very hard) - Complete architecture, testing, documentation (2-3 weeks)

// You think I can build the chat API in 2 weeks ? 😂 I have school too
// Absolutely! With dedication and consistent daily work of 1-2 hours, you can definitely build a functional chat API in 2 weeks. It's a great project to solidify your Express.js skills.


// Okay so now where can I deploy, do I need a server to deploy to. Is there a Vercel for backend?
// Yes, there are several options for deploying Node.js/Express applications:
// - Vercel (for serverless functions and some Express apps)
// - Heroku (easy to use, good for beginners)
// - Railway (modern alternative to Heroku)
// - Render (simple deployment with free tier)
// - AWS (Amazon Web Services)
// - Google Cloud Platform
// - DigitalOcean (more control, more cost)
// - Fly.io (good for global deployment)
// - Azure (Microsoft's cloud platform)
// For beginners, I'd recommend starting with Render or Railway as they're very beginner-friendly and offer free tiers.
// They all have free tiers so you can start small and scale up as needed.

# Travlr Getaways

![Travlr Getaways logo](public/images/logo.png)

**Full Stack Travel Management Application | CS 465 – Full Stack Development I**

![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=node.js&logoColor=white) ![Express](https://img.shields.io/badge/Express-4-333333?logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-Testing-6E9F18?logo=vitest&logoColor=white)

Travlr Getaways is a MEAN stack application with a customer-facing website for browsing travel destinations and an administrative single-page application (SPA) for managing trip listings. Both interfaces use a shared REST API and MongoDB database, allowing changes made through the administrative portal to be reflected on the public website.

This project was developed as part of Southern New Hampshire University's CS 465 Full Stack Development I course and serves as a foundation for Full Stack Development II and the Computer Science capstone.

[Project Board](https://github.com/users/JoshSevy/projects/4) · [Course Reflection](#cs-465-course-reflection)

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
  - [Repository Structure](#repository-structure)
  - [Software Design Document](#software-design-document)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing and Security](#testing-and-security)
- [Project Roadmap](#project-roadmap)
- [CS 465 Course Reflection](#cs-465-course-reflection)
  - [Architecture](#architecture)
  - [Functionality](#functionality)
  - [Testing](#testing)
  - [Reflection](#reflection)

## Features

| Customer-facing website | Administrative SPA | Backend |
| --- | --- | --- |
| Browse available trips | View trip listings | RESTful API |
| View individual trip details | Add, edit and delete trips | MongoDB persistence |
| Browse rooms, meals and news | Reusable trip cards and forms | Mongoose models |
| Server-rendered Handlebars pages | Sign in and sign out | Password hashing and JWT validation |

Additional engineering practices include module-based branches, pull request templates, a GitHub project board, Angular unit tests, coverage reporting and JSDoc documentation. Trip deletion extends the course guide's original trip management functionality to support all four CRUD operations.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Public website | HTML, CSS, JavaScript, Express, Handlebars |
| Administrative SPA | Angular 22, TypeScript, RxJS, Angular Router, HttpClient |
| API | Node.js, Express 4, REST, JSON |
| Data | MongoDB, Mongoose |
| Authentication | Passport Local, JSON Web Tokens (JWT), Node.js crypto |
| Testing | Vitest, Angular testing utilities, Postman |
| Development workflow | Git, GitHub, GitHub Projects, npm |

## Application Architecture

The public website uses server-side MVC routing and Handlebars rendering. The administrative SPA uses Angular components, routing and services to render the interface in the browser. Both retrieve trip information through the same REST API. Write requests to the trip endpoints pass through JWT authentication middleware before reaching their controllers.

```mermaid
flowchart TD
    Customer[Customer browser] --> MVC[Express page routes and controllers]
    MVC --> HBS[Handlebars views]
    HBS -->|Rendered HTML| Customer
    MVC -->|HTTP fetch| API[Express REST API routes]
    Admin[Angular administrative SPA] --> Service[TripData / HttpClient]
    Service --> API
    API -->|Public trip reads| Trips[Trip API controller]
    API -->|Trip writes| JWT[JWT middleware]
    JWT -->|Valid token| Trips
    API -->|Login and registration| Auth[Authentication controller]
    Trips --> ODM[Mongoose models]
    Auth --> ODM
    ODM --> DB[(MongoDB)]
```

### Repository Structure

```text
cs465-fullstack/
├── .github/          # Pull request template
├── app_admin/        # Angular administrative SPA
│   └── src/app/      # Components, models, services and interceptor
├── app_api/          # REST API, models and authentication
│   ├── config/
│   ├── controllers/
│   ├── models/
│   └── routes/
├── app_server/       # Express MVC application
│   ├── controllers/
│   ├── routes/
│   └── views/
├── bin/              # Server entry point
├── data/             # JSON content and seed data
├── public/           # Static assets
├── app.js
├── package.json
└── README.md
```
### Software Design Document

The [Software Design Document (SDD)](./docs/CS_465_Software_Design_Document.pdf)
provides a more detailed overview of the Travlr Getaways application,
including its architecture, design decisions, and implementation.

The document covers:

- Executive summary and design constraints
- Three-tier application architecture
- UML component, sequence, and class diagrams
- RESTful API endpoint specifications
- Angular administrative SPA
- Application testing and validation

[View Software Design Document (PDF)](./docs/CS_465_Software_Design_Document.pdf)

## Screenshots

The following screenshots demonstrate the customer-facing website,
administrative SPA, and authentication functionality.

### Customer-Facing Website

![Travlr Getaways Home Page](./docs/screenshots/customer/home.png)

<details>
<summary>View additional customer website screenshots</summary>

#### Home Page

![Home Page](./docs/screenshots/customer/home.png)

#### Trip Listings

![Trip Listings](./docs/screenshots/customer/trip-listing.png)

#### Trip Details

![Trip Details](./docs/screenshots/customer/trip-details.png)

#### Rooms

![Rooms](./docs/screenshots/customer/rooms.png)

#### Meals

![Meals](./docs/screenshots/customer/meals.png)

#### News

![News](./docs/screenshots/customer/news.png)

#### Contact

![Contact](./docs/screenshots/customer/contact.png)

</details>

### Administrative SPA

![Administrative Dashboard](docs/screenshots/admin/dashboard.png)

<details>
<summary>View administrative functionality</summary>

#### Add a Trip

![Add Trip](./docs/screenshots/admin/add-trip.png)

#### Edit a Trip

![Edit Trip](./docs/screenshots/admin/edit-trip.png)

#### Delete a Trip

![Delete Trip](./docs/screenshots/admin/delete-trip.png)

</details>

<details>
<summary>View authentication functionality</summary>

#### Administrative Login

![Login](./docs/screenshots/admin/login.png)

#### Authenticated Dashboard

![Authenticated Dashboard](./docs/screenshots/admin/authenticated-dashboard.png)

</details>

## Getting Started

### Prerequisites

Install the following tools before running the application locally:

- [Node.js and npm](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [MongoDB Community Edition](https://www.mongodb.com/try/download/community)
- [Angular CLI](https://angular.dev/tools/cli)
- [Postman](https://www.postman.com/downloads/)

[MongoDB Compass](https://www.mongodb.com/products/tools/compass) or
[DBeaver](https://dbeaver.io/) can also be used to view and manage database records.

Use a version of Node.js compatible with Angular 22 and the
dependencies defined in the project.

### Installation

Clone the repository and install the Express application dependencies:

```bash
git clone https://github.com/JoshSevy/cs465-fullstack.git
cd cs465-fullstack
npm install
```

Install the Angular CLI:

```bash
npm install -g @angular/cli@22
```

Install the Angular application dependencies:

```bash
cd app_admin
npm install
cd ..
```

### Environment Configuration

Create a `.env` file in the root of the project containing
a private secret used to sign and validate JSON Web Tokens (JWT).

```dotenv
JWT_SECRET=your_private_secret
```

Replace the placeholder with a unique, randomly generated secret.

The `.env` file is excluded from version control through `.gitignore`
and should not be committed to the repository.

### Database Initialization

Ensure MongoDB is running locally before initializing the database.
From the root of the project, execute the following command:

```bash
node app_api/models/seed.js
```

The seed script populates the `trips` collection within the `travlr`
database using the sample records defined in `data/trips.json`.

Use MongoDB Compass or DBeaver to verify that the database and trip
records have been created.

> [!WARNING]
> Running the seed script removes existing trip records before
> inserting the sample data.

## Running the Application

The Express application and Angular administrative SPA run
independently and require separate terminal sessions.

### Express Application

From the root of the project, start the Express server:

```bash
npm start
```

The Express server hosts both the customer-facing website
and the REST API.

### Angular Administrative SPA

In a separate terminal, navigate to the Angular application
and start the development server:

```bash
cd app_admin
ng serve
```

Alternatively, run `npm start` from the `app_admin` directory.

### Local Application URLs

| Application | URL |
| --- | --- |
| Customer Website | http://localhost:3000 |
| Travel Listings | http://localhost:3000/travel |
| Administrative SPA | http://localhost:4200 |
| REST API | http://localhost:3000/api/trips |

### Registering a User

Before signing in to the administrative SPA, create a local
user account using Postman.

1. Create a new POST request.
2. Set the URL to `http://localhost:3000/api/register`.
3. Navigate to the Body tab.
4. Select `x-www-form-urlencoded`.
5. Provide the following fields:

| Key | Example Value |
| --- | --- |
| name | Development User |
| email | developer@example.com |
| password | Your private test password |

6. Send the request.

A successful registration returns an HTTP 200 response
containing a JSON Web Token (JWT).

Navigate to http://localhost:4200/login and sign in using
the registered user information to access trip management
functionality.

## API Documentation

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET    | /api/trips | Retrieve all trips | Public |
| GET    | /api/trips/:tripCode | Retrieve a single trip by trip code | Public |
| POST   | /api/trips | Create a new trip | JWT Required |
| PUT    | /api/trips/:tripCode | Update a trip | JWT Required |
| DELETE | /api/trips/:tripCode | Delete a trip | JWT Required |
| POST   | /api/register | Register a new user | Public |
| POST   | /api/login | Authenticate a user and return a JWT | Public |

Trip creation and update requests accept JSON trip data. Protected requests require an `Authorization: Bearer <JWT>` header. Successful registration and login return a JSON object containing a token. A successful deletion returns HTTP 204 (No Content).

## Testing and Security

Run the administrative application's unit tests, coverage report and build from `app_admin`:

```bash
npm test
npm run test:coverage
npm run build
```

The repository includes tests for components, trip data services, authentication, browser storage and the JWT interceptor. Manual API testing complements these tests by exercising the Express routes, authentication middleware and MongoDB persistence together.

The application hashes passwords with a salt, uses Passport to authenticate credentials and issues signed JWTs. The Angular interceptor attaches the token to outgoing requests when the user is signed in. The API verifies tokens before allowing trip creation, updates or deletion.

This is a local educational implementation, not a production-ready authorization system. Registration is public and authenticated users are not separated by roles. Production deployment would require stronger password hashing settings, role-based access controls, secure token handling, HTTPS, input validation and configurable origins.

## Project Roadmap

Follow the [Travlr Getaways project board](https://github.com/users/JoshSevy/projects/4) for completed coursework, upcoming assignments, and proposed capstone enhancements. The board links implementation pull requests, supporting evidence, and planning issues.

- **CS-465 — Full Stack Development I:** Progress from an Express-hosted static website through MVC routing, Handlebars templates, JSON-driven content, MongoDB persistence, REST APIs, and an Angular administrative SPA. Modules 1–6 document this foundation; Module 7 adds authentication and authorization.
- **Full Stack Development II:** Build on the course baseline, with deliverables to be scoped after reviewing the next course's syllabus and requirements.
- **Capstone modernization:** Preserve the guide-based implementation and evolve it through database migration of rooms, meals, and blog content; Angular modernization; deliberate state management; automated testing; and security improvements. GraphQL is an optional evaluation, subject to a demonstrated benefit over the existing REST API.

The board separates **Completed**, **Upcoming**, **In Progress**, and **Backlog** work. Completed coursework does not necessarily mean its pull request has been merged; PR status remains the source of truth for integration.

## CS-465 Course Reflection

## Architecture

The two approaches I used for frontend development differed primarily in where the pages were rendered. The customer-facing website started with static HTML and CSS before I converted the pages to Handlebars templates. Express handles the page requests, and the controllers retrieve trip data and pass it to the templates. The server renders the HTML and returns it to the browser. This works well for customers browsing available destinations because the content is available in the initial HTML response without having to load the administrative application's JavaScript bundle.

The Angular administrative SPA takes a different approach. Angular uses TypeScript, components, services and client-side routing to manage the interface in the browser. Instead of requesting a new HTML page from Express for each interaction, the SPA uses HttpClient to request JSON from the REST API and updates the displayed data. This is useful for staff who need to add, edit, or delete trips without navigating through a series of server-rendered pages. The tradeoff is that supporting both frontend approaches requires maintaining and testing two sets of views.

MongoDB was the backend database of choice as its document model is very well suited to the data that the app deals
with. Rather than a relational database with data in tables and columns and all the associated relationships, MongoDB uses collections of BSON documents. This gives us the flexibility to grow and change the data model as we add new travel data and features to the app, without having to go back and alter a rigid database schema. I used Mongoose as an ODM to define the structure of our trip and user documents, enforce required fields and data types, and make database operations in the Express app much easier.

### Functionality

JavaScript and TypeScript were used to implement the application logic. JSON is a text format for representing structured data. JSON itself does not contain any functions or application behavior. In the case of Travlr Getaways, the Express API returns the trip records in JSON format, which the public website can then parse the response and pass to Handlebars. The Angular application can also use the same format  through the Trip interface. The admin SPA uses the same format when it sends trip data back to the API to create or update a record.

One of the larger refactors throughout the course was moving from hardcoded HTML to data-driven Handlebars templates and extracting the header and footer into reusable partials. I then replaced the travel controller's direct access to the trips.json file with requests to the REST API backed by MongoDB. In Angular, I separated the individual trip cards from the trip listing component and moved HTTP communication into the TripData service. Reusing the trip card allows me to maintain the layout and behavior of a trip in one place, which reduces duplicated code, makes changes more consistent, and gives me smaller components to test independently.

### Testing

Working with REST APIs is already a regular part of my responsibilities as a software engineer. What I enjoyed about this project was having control over both the implementation of the API and how it was consumed by the frontend. When testing the Express API through Postman, I considered the HTTP method, route parameters, request body, response structure, and HTTP status code. For example, when testing the PUT endpoint, I wanted to verify that the correct trip was being updated based on the trip code passed in the URL. I could then make a separate GET request to verify the persisted changes. Having two separate frontend applications also let me validate the integration by making changes through the Angular administrative SPA and verifying those changes on the customer-facing website.

In addition to manually testing the Express endpoints, I introduced unit testing and code coverage to the Angular application using Vitest. For the Angular unit tests, I wanted to validate all the components and services without needing the Express server or MongoDB instances running. The unit tests covered component interactions, HTTP requests within the TripData service, authentication behavior, and the JWT interceptor. Isolating the responsibilities makes it easy to identify if an issue originates in the frontend, the API, or the database layer.

Testing authentication at both layers enables me to confirm that each component of the app is doing its job correctly. On the Angular side, I can check that the HTTP interceptor is correctly attaching the JWT to outgoing requests. On the Express side, I can check that the middleware accepts valid tokens and rejects requests with no token, an invalid token, or an expired token. I also need to make sure that public GET endpoints are still accessible without authentication. This is a key distinction as hiding the admin controls in the frontend is good for the UX but doesn't stop someone from just making a request to the API directly. The backend has to enforce authentication requirements regardless of where the request comes from.

### Reflection

My professional experience has been predominantly in the frontend, so one of the things I wanted to do in this course was to get a better understanding of the backend and how the various layers of a full-stack application work together. The opportunity to build the Express API, define the Mongoose schemas, and implement authentication let me take on backend responsibilities that would normally fall to other teams in a larger application. Having worked with Angular professionally for years meant I could focus on the interaction between the admin app and the backend, and how database changes would manifest in both the admin and the front end.

I built the project much like I would in a pro environment (PRS, project board, reusable components, unit tests, technical documentation, etc.). I've also thrown in trip deletion as a bit of a bonus (to complete the CRUD). As a software engineer and technical manager, I strongly believe in the value of understanding how a change at one level of the stack can impact another. It really helps you make better technical decisions, and it really helps you communicate with the engineers in other parts of the app. That's something I intend to build on in Full Stack Development II, and ultimately the capstone will be a good opportunity to revisit some of the architectural decisions we made, modernize the Angular implementation, and add more functionality to the app.

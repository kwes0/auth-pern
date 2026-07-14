https://www.youtube.com/watch?v=b8tGF2A6ZnY

## Installation

yarn add express pg bcryptjs jsonwebtoken cookie-parser dotenv cors
yarn add nodemon --dev

## Importation

- plain text - importing a default export
- curly braced - importing a named export
- quotes - module specifier to indicate the source location.

## Types of arrow functions

`()=>{}` - full function body and a return is explicit
const add = (a + b) => {
return a + b;
};
`()=>()` - a single expression and the return is implicit
const add = (a,b) =>(a + b);

## To start the project

- package.json set scripts in the file to "nodemon server.js"
- in terminal run - yarn dev.
- production grade - node server.js

## pgAdmin

Installation - download from website.

CREATE TABLE users(
id BIGSERIAL PRIMARY KEY,
username VARCHAR(100) NOT NULL,
email VARCHAR (255) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

## Pool

- Pool imported from pg is a connection pool manager that maintains a reusable set of PostgreSQL client connections, allowing applications to efficiently handle concurrent database requests without the overhead of establishing new TCP/TLS connections for every query.
- For connection to pool we can use the either of the following:

```sql
# Individual connection variables
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
});
# Database URL
 const pool1 = new Pool({
  connectionString: 'postgresql://username:password@localhost:5432/DB_NAME'
 })

```

- For production apps, the connection string approach is often preferred for simplicity if your hosting provider supplies a DATABASE_URL. If you need fine-grained control over each parameter or construct the config from multiple sources, the individual properties approach is better.

# 5th July

- Unlike in this project, the best practice folder hierachy in routing is
  /routes
  auth.js - define the routes in authentication
  /controllers
  authControllers.js - define the logic to handle authentication
  /middleware
  authMiddleware.js - define the logic to handle authenticated routes

## Routing
Define the router and the routes
  - `const router = express.Router();`
  - `router.post(name, middleware, logic);`
  - `router.get(name, middleware, logic);`
Export the router
  `export default router`
In the main file
  import the file_name from the 'file_name.js';
  Initalize the routes to be used - `app.use('/nameTypeOfRoute', file_name)`

## Prisma
### prisma config
  - env edit and remove process from url assignment
  `import { defineConfig, env } from "prisma/config";`
### schema.prisma
  - 
  
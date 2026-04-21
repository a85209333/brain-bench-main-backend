const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Interview Test API",
      version: "1.0.0",
      description: "API for HackerRank-style interview test platform",
    },
    servers: [{ url: "http://localhost:5000", description: "Local server" }],
  },
  apis: ["./routes/*.js"],
};

module.exports = swaggerJsdoc(options);

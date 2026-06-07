const swaggerJsDoc =
require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title:
      "Project Management API",
      version: "1.0.0",
      description:
      "Multi-Tenant SaaS API"
    },
    servers: [
      {
        url:
        "http://localhost:5000"
      }
    ]
  },
  apis: [
    "./src/routes/*.js"
  ]
};

module.exports =
swaggerJsDoc(options);
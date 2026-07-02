const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'API - Votaciones Condominio',
    description: 'Documentación generada automáticamente'
  },
  host: 'localhost:3000',
  schemes: ['http'],
};

const outputFile = './src/docs/swagger-output.json';
const endpointsFiles = ['./src/routes/index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/docs/swagger-output.json');
const admin = require('firebase-admin');

const routes = require('./src/routes');
const connectDB = require('./config/mongoDb');

const port = process.env.PORT || 3000;

function loadFirebaseServiceAccount() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  }

  const localCredentialsPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || path.join(__dirname, 'config', 'firebase.local.json');

  if (fs.existsSync(localCredentialsPath)) {
    return require(localCredentialsPath);
  }

  throw new Error('Firebase credentials are not configured. Set FIREBASE_SERVICE_ACCOUNT_JSON or FIREBASE_SERVICE_ACCOUNT_PATH to an untracked file.');
}

const serviceAccount = loadFirebaseServiceAccount();

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api', routes);

connectDB().then(() => {
  app.listen(port, () =>
    console.log(`Servidor iniciado en puerto ${port}`)
  );
});


import express from 'express';
import startApp from './src/bootstrap.js';

 const app = express();

 startApp(app, express);

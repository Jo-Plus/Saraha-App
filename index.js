import path from 'node:path'
import * as dotenv from 'dotenv'
dotenv.config({ path: path.resolve("./src/config/.env.prod") })

import bootstrap from './src/app.controller.js'
import express from 'express'

const app = express();
bootstrap(app, express);

export default app;

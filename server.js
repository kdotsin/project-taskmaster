import 'dotenv/config';
import e from 'express';
import connectDb from './config/connection.js';
import router from './routes/index.js'

const app = e();
const PORT = process.env.PORT || 3000;

async function startServer() {
  await connectDb();
  app.listen(PORT, () => { console.log('Server running at localhost:', PORT) });
}

app.use(e.urlencoded({ extended: true }));
app.use(e.json());

app.use(router)

startServer();
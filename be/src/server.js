import dotenv from 'dotenv';
import server from './server/index.js';

if (process.env.NODE_ENV === 'test') {
  dotenv.config({
    path: path.resolve(process.cwd(), '.test.env'),
  });
} else {
  dotenv.config();
}

const host = process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0';
const port = process.env.PORT;

server.listen(port, host, () => console.log(`Server running on http://${host}:${port}`));
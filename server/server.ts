import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { connectDB } from './db/db';
import priceListRoute from './routes/priceListRoute';

const app = express();

app.use(cors({
    origin: 'http://localhost:4200'
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({
    extended: true,
}));

app.use('/api/price-list', priceListRoute);

connectDB().then(() => {
    app.listen(3001, () => {
        console.log("Server Listening on PORT: 3001...");
    });
});

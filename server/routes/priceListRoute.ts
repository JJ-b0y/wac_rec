import { Router } from 'express';
import bodyParser from 'body-parser';
import { DELETEPriceList, GETPriceList, POSTPriceList, PUTPriceList } from '../controllers/priceListController';

const router = Router();

router.use(bodyParser.json());
router.use(bodyParser.urlencoded({
    extended: true,
}));

router.get('/', GETPriceList);

router.post('/', POSTPriceList);

router.put('/:id', PUTPriceList);

router.delete('/:id', DELETEPriceList);

export default router;
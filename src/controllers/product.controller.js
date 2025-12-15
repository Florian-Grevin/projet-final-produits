const productService  = require('../services/product.service')
const asyncHandler = require('../utils/asyncHandler');


function getQueryParams(req) {
    return req.query.min_price
}
const { ERROR_TYPES, sendError } = require('../utils/errors');

const validateQueryParams = (req, res, next) => {
    const {
        page,
        limit,
        minYear,
        maxYear,
        minPrice,
        maxPrice,
        featured 
    } = req.query;

    if (page !== undefined && (isNaN(parseInt(page)) || parseInt(page) < 1)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'page' должен быть положительным числом`);
    }

    if (limit !== undefined && (isNaN(parseInt(limit)) || parseInt(limit) < 1)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'limit' должен быть положительным числом`);
    }

    if (minYear !== undefined && (isNaN(parseInt(minYear)) || parseInt(minYear) < 1)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'minYear' должен быть положительным числом`);
    }

    if (maxYear !== undefined && (isNaN(parseInt(maxYear)) || parseInt(maxYear) < 1)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'maxYear' должен быть положительным числом`);
    }

    if (minPrice !== undefined && (isNaN(parseFloat(minPrice)) || parseFloat(minPrice) < 0)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'minPrice' должен быть неотрицательным числом`);
    }

    if (maxPrice !== undefined && (isNaN(parseFloat(maxPrice)) || parseFloat(maxPrice) < 0)) { 
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'maxPrice' должен быть неотрицательным числом`);
    }

    if (featured !== undefined && featured !== 'true' && featured !== 'false') {
         return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'featured' должен быть строкой "true" или "false"`);
    }

    if (minYear !== undefined && maxYear !== undefined && parseInt(minYear) > parseInt(maxYear)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Значение 'minYear' не может быть больше 'maxYear'`);
    }

    if (minPrice !== undefined && maxPrice !== undefined && parseFloat(minPrice) > parseFloat(maxPrice)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Значение 'minPrice' не может быть больше 'maxPrice'`);
    }

    next();
};

module.exports = validateQueryParams;
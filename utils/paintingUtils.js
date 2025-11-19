const applySearch = (paintings, searchTerm) => {
    if (!searchTerm) return paintings;
    return paintings.filter(painting =>
        painting.title.toLowerCase().includes(searchTerm) ||
        painting.artist.toLowerCase().includes(searchTerm) ||
        painting.description.toLowerCase().includes(searchTerm)
    );
};

const applyFilters = (paintings, filters) => {
    let filtered = [...paintings];

    if (filters.genre) {
        const genreTerm = filters.genre.toLowerCase();
        filtered = filtered.filter(painting =>
            painting.genre && Array.isArray(painting.genre) && 
            painting.genre.map(g => g.toLowerCase()).includes(genreTerm) 
        );
    }

    if (filters.artist) {
        const artistTerm = filters.artist.toLowerCase();
        filtered = filtered.filter(painting =>
            painting.artist.toLowerCase().includes(artistTerm)
        );
    }

    if (filters.minYear !== undefined && !isNaN(parseInt(filters.minYear))) {
        const minYearNum = parseInt(filters.minYear);
        filtered = filtered.filter(painting => painting.year >= minYearNum);
    }

    if (filters.maxYear !== undefined && !isNaN(parseInt(filters.maxYear))) {
        const maxYearNum = parseInt(filters.maxYear);
        filtered = filtered.filter(painting => painting.year <= maxYearNum);
    }

    if (filters.minPrice !== undefined && !isNaN(parseFloat(filters.minPrice))) {
        const minPriceNum = parseFloat(filters.minPrice);
        filtered = filtered.filter(painting => painting.price >= minPriceNum);
    }

    if (filters.maxPrice !== undefined && !isNaN(parseFloat(filters.maxPrice))) {
        const maxPriceNum = parseFloat(filters.maxPrice);
        filtered = filtered.filter(painting => painting.price <= maxPriceNum);
    }

    if (filters.featured !== undefined) {
        const featuredBool = filters.featured === 'true';
        filtered = filtered.filter(painting => painting.isFeatured === featuredBool);
    }

    return filtered;
};

const applySorting = (paintings, sortBy, sortOrder) => {
    if (!sortBy) return paintings; 
    const sortField = sortBy.toLowerCase(); 
    const order = sortOrder.toLowerCase() === 'desc' ? -1 : 1; 
    return [...paintings].sort((a, b) => {
        let valueA = a[sortField];
        let valueB = b[sortField];

        if (valueA == null && valueB == null) return 0;
        if (valueA == null) return order; 
        if (valueB == null) return -order;

        if (typeof valueA === 'string' && typeof valueB === 'string') {
            valueA = valueA.toLowerCase();
            valueB = valueB.toLowerCase();
        }

        if (valueA < valueB) return -order;
        if (valueA > valueB) return order;
        return 0;
    });
};

const applyPagination = (paintings, page, limit) => {
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    if (isNaN(pageNum) || isNaN(limitNum) || pageNum < 1 || limitNum < 1) {
        console.error(`Invalid pagination params: page=${page}, limit=${limit}. pageNum: ${pageNum}, limitNum: ${limitNum}`);
        return {
             data: [],
            pagination: {
                currentPage: isNaN(pageNum) ? null : pageNum,
                totalPages: 0,
                itemsPerPage: isNaN(limitNum) ? null : limitNum,
                totalItems: paintings.length,
                hasNextPage: false,
                hasPrevPage: false
            }
        };
    }

    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;

    const paginatedData = paintings.slice(startIndex, endIndex);

    return {
        data: paginatedData, 
        pagination: {
            currentPage: pageNum,
            totalPages: Math.ceil(paintings.length / limitNum),
            itemsPerPage: limitNum,
            totalItems: paintings.length,
            hasNextPage: pageNum < Math.ceil(paintings.length / limitNum),
            hasPrevPage: pageNum > 1
        }
    };
};

module.exports = {
    applySearch,
    applyFilters,
    applySorting,
    applyPagination
};
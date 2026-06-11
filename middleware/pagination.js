function paginate(req, res, next) {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const size = Math.min(100, Math.max(1, parseInt(req.query.size) || parseInt(req.query.limit) || 20));
  const offset = parseInt(req.query.offset) || (page - 1) * size;
  const sort = req.query.sort || 'createdDate';
  const order = (req.query.order || 'desc').toUpperCase() === 'ASC' ? 'asc' : 'desc';

  req.pagination = { page, size, offset, sort, order };
  next();
}

function paginatedResponse(data, total, pagination) {
  const { page, size, offset, sort, order } = pagination;
  const totalPages = Math.ceil(total / size);
  
  return {
    data,
    pagination: {
      page,
      size,
      totalElements: total,
      totalPages,
      offset,
      sort,
      order,
      first: page === 1,
      last: page >= totalPages,
      empty: data.length === 0
    },
    links: {
      self: `?page=${page}&size=${size}&sort=${sort}&order=${order}`,
      first: `?page=1&size=${size}&sort=${sort}&order=${order}`,
      prev: page > 1 ? `?page=${page - 1}&size=${size}&sort=${sort}&order=${order}` : null,
      next: page < totalPages ? `?page=${page + 1}&size=${size}&sort=${sort}&order=${order}` : null,
      last: totalPages > 0 ? `?page=${totalPages}&size=${size}&sort=${sort}&order=${order}` : null
    }
  };
}

module.exports = { paginate, paginatedResponse };

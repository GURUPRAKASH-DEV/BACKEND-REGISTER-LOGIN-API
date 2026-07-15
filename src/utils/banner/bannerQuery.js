const getPagination = (page, limit) => {

    page = Number(page) || 1;
    limit = Number(limit) || 10;

    return {
        page,
        skip: (page - 1) * limit,
        limit,
    };
};

const getPaginationMeta = (
  page,
  limit,
  totalRecords
) => {
  return {
    currentPage: page,
    limit,
    totalRecords,
    totalPages: Math.ceil(totalRecords / limit),
  };
};


const getSearchFilter = (search) => {

    if (!search) return {};

    return {
        name: {
            $regex: search,
            $options: "i",
        },
    };
};


const getStatusFilter = (status) => {

    if (status === undefined) {
        return {};
    }

    return {
        status: status === "true",
    };
};


const getSort = (
    sortBy = "createdAt",
    order = "asc"
) => {

    return {
        [sortBy]:
            order === "asc" ? 1 : -1,
    };
};


module.exports = {
  getPagination,
  getPaginationMeta,
  getSearchFilter,
  getStatusFilter,
  getSort,
};
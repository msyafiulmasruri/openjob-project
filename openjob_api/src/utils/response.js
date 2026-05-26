const response = (res, statusCode, message, data) => {
  return res
    .status(statusCode)
    .json({
      code: statusCode,
      status: statusCode < 400 ? 'success' : 'failed',
      message,
      data: data !== undefined ? data : null,
    })
    .end();
};

export default response;

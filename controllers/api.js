// API documentation endpoint.
exports.api = function (req, res) {
  res.json([
    {
      resource: 'mydatas',
      verbs: ['GET', 'POST'],
      description: 'List all records or create a record.'
    },
    {
      resource: 'mydatas/:id',
      verbs: ['GET', 'PUT', 'DELETE'],
      description: 'Retrieve, update, or delete one record by ID.'
    }
  ]);
};

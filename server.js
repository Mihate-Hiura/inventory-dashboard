const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.get('/api/vehicles', (req, res) => {
  const db = router.db;
  const vehicles = db.get('vehicles').value() || [];
  const models = db.get('models').value() || [];
  const makes = db.get('makes').value() || [];

  const search = req.query.search ? req.query.search.toLowerCase() : null;
  const makeId = req.query.makeId;
  const modelId = req.query.modelId;
  const age = req.query.age;

  let data = [...vehicles];

  if (search || makeId || modelId || age) {
    data = data.filter(v => {
      const model = models.find(m => m.id === v.modelId);
      const make = model ? makes.find(m => m.id === model.makeId) : null;
      
      let matchMake = true;
      if (makeId && makeId !== 'all') {
        matchMake = make && make.id === makeId;
      }

      let matchModel = true;
      if (modelId && modelId !== 'all') {
        matchModel = v.modelId === modelId;
      }

      let matchAge = true;
      if (age && age !== 'all') {
        if (age === 'new') matchAge = v.daysInInventory <= 30;
        else if (age === 'standard') matchAge = v.daysInInventory > 30 && v.daysInInventory <= 90;
        else if (age === 'aging') matchAge = v.daysInInventory > 90;
        else if (!isNaN(parseInt(age))) matchAge = v.year === parseInt(age);
      }
      
      let matchSearch = true;
      if (search) {
        matchSearch = 
          (model && model.name.toLowerCase().includes(search)) || 
          (make && make.name.toLowerCase().includes(search)) ||
          v.vin.toLowerCase().includes(search);
      }
      
      return matchMake && matchModel && matchAge && matchSearch;
    });
  }

  res.json(data);
});

server.use(jsonServer.rewriter({
  '/api/*': '/$1'
}));

server.use(router);

const port = process.env.PORT || 3001;
server.listen(port, () => {
  console.log(`JSON Server is running on port ${port}`);
});

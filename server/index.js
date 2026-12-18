'use strict';

require('dotenv').config();
const app = require('./app');

const port = process.env.PORT || 4050;
app.listen(port, () => {
  console.log('[luadhan] listening on http://localhost:' + port);
  console.log('[luadhan] api at /api/luadhan  ·  site at /');
});

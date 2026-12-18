/**
 * Standalone Express app for local development.
 * The shared deployment mounts server/luadhan-router.js at /api/luadhan instead.
 */
'use strict';

const path = require('path');
const express = require('express');
const cors = require('cors');
const router = require('./luadhan-router');

const app = express();
app.use(cors());
app.use('/api/luadhan', router);
app.use(express.static(path.join(__dirname, '..')));

module.exports = app;

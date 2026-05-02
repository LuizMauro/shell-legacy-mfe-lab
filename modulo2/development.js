const merge = require('webpack-merge');
const base = require('./scripts/webpack.base.js');

module.exports = merge(base('development'), {});

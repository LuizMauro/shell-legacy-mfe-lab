const merge = require('webpack-merge');
const base = require('./scripts/webpack.base.js');

module.exports = merge(base('localhost'), {
  devServer: {
    port: 4000,
    historyApiFallback: true,
    hot: true,
  },
});

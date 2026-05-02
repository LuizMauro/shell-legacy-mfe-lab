const webpack = require('webpack');
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const keys = require('lodash/keys');
const entry = require('./webpack.entry.js');
const ModuleConfig = require('../src/Module.json');
const pkg = require('../package.json');

const version = pkg.version;
const babelrc = JSON.stringify(require('../babel.config.json'));

const base = (env) => {
  const config = {
    entry,
    output: {
      filename: `js/[name].${version}.js`,
      path: path.join(__dirname, '..', 'release'),
      publicPath: '/',
      library: '[name]',
      libraryTarget: 'umd',
      globalObject: 'this',
    },
    resolve: {
      extensions: ['.js', '.jsx', '.json'],
    },
    plugins: [
      new webpack.DefinePlugin({
        'process.env': {
          NODE_ENV: JSON.stringify(env === 'development' ? 'development' : 'production'),
        },
      }),
    ],
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: [
            {
              loader: 'babel-loader',
              options: JSON.parse(babelrc),
            },
          ],
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
        {
          test: /\.less$/,
          use: ['style-loader', 'css-loader', 'less-loader'],
        },
      ],
    },
  };

  const chunks = keys(entry);
  for (let i in chunks) {
    config.plugins.push(
      new HtmlWebpackPlugin({
        minify: false,
        template: './src/html/index.ejs',
        filename: `${chunks[i]}.html`,
        chunks: [chunks[i]],
        inject: true,
        id: ModuleConfig.id,
      })
    );
  }

  return config;
};

module.exports = base;

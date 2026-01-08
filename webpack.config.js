// webpack.config.js
const path = require('path');

module.exports = {
  mode: 'development',
  entry: {
    auth: './src/auth.js',
    dash: './src/dash.js',
  },

  output: {
    filename: 'script[name].js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },

  devServer: {
    static: {
      directory: path.join(__dirname, '/'),
    },
    compress: true,
    port: 8080,
    open: false,
  },

};

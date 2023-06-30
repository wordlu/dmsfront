'use strict'
const path = require('path')
const fs =  require('fs')
const defaultSettings = require('./src/settings.js')
const packageName = require('./package.json').name;

require('events').EventEmitter.defaultMaxListeners = 0
function resolve(dir) {
  return path.join(__dirname, dir)
}
var webpack = require('webpack');
const { date } = require('jszip/lib/defaults')

const name = defaultSettings.title || 'LiangDao Data Management System' // page title

// If your port is set to 80,
// use administrator privileges to execute the command line.
// For example, Mac: sudo npm run
// You can change the port by the following method:
// port = 9527 npm run dev OR npm run dev --port = 9527
const port = process.env.port || process.env.npm_config_port || 9985 // dev port

const time = new Date()
const year = time.getFullYear()
const month = time.getMonth() + 1 < 10 ? "0" + (time.getMonth() + 1) : time.getMonth() + 1;
const day = time.getDate() < 10 ? "0" + time.getDate() : time.getDate();

const version = `${year}.${month}${day}.${new Date().getTime()}`
console.log(process.env.VUE_APP_BASE_API,'process.env.VUE_APP_BASE_API')

// All configuration item explanations can be find in https://cli.vuejs.org/config/
module.exports = {
  /**
   * You will need to set publicPath if you plan to deploy your site under a sub path,
   * for example GitHub Pages. If you plan to deploy your site to https://foo.github.io/bar/,
   * then publicPath should be set to "/bar/".
   * In most cases please use '/' !!!
   * Detail: https://cli.vuejs.org/config/#publicpath
   */

  publicPath: `${process.env.VUE_APP_BASE_API}/Labeling_Platform`,
  outputDir: 'dist',
  assetsDir: 'static',
  // eslint代码检查
  // lintOnSave: process.env.NODE_ENV === 'development',
  lintOnSave: false,
  productionSourceMap: false,
  runtimeCompiler: true,
  devServer: {
    port: port,
    headers: {
      'Access-Control-Allow-Origin': '*'
    },
    open: true,
    overlay: {
      warnings: false,
      errors: true
    },
    proxy: {
      '/api': {
        // target: 'http://10.86.14.34:80',
        // target: 'http://118.194.240.189:38393',
        // target: 'http://zhulu.liangdao.ai/',
        target: "http://zhulu.dms.liangdao.ai.10.86.14.200.nip.io",
        changeOrigin: true,
        ws: true,
        pathRewrite:{
          '^/api':'site1/api'
        }
      },
      '/front_end_configure/': {
        target: 'http://zhulu.liangdao.ai/',
        // target: 'http://10.86.14.34:80',
        // target: "https://547zm06401.zicp.fun",
        changeOrigin: true,
        ws: true,
        pathRewrite:{
          '^/front_end_configure/':'/front_end_configure/'
        }
      }
    }
  },
  configureWebpack: {
    // provide the app's title in webpack's name field, so that
    // it can be accessed in index.html to inject the correct title.
    name: name,
    output: {
      library: `${packageName}-[name]`,
      libraryTarget: 'umd', // 把微应用打包成 umd 库格式
      jsonpFunction: `webpackJsonp_${packageName}`,
    },
    plugins: [
      new webpack.ProvidePlugin({
        $:"jquery",
        jQuery:"jquery",
        "windows.jQuery":"jquery"
      }),
      function() {
        // 修改package.json中的版本号
        this.plugin('done', function () {
          return //暂停版本号修改
          const pkgPath = path.join(__dirname, './package.json');
          let pkg = fs.readFileSync(pkgPath);
          pkg = JSON.parse(pkg);
          pkg.version = `${version}`;
          fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
        });
      },

      new webpack.DefinePlugin({
        'process.env.MY_VERSION': JSON.stringify(require('./package.json').version)
        // 项目中使用 process.env.MY_VERSION 输出
      })
    ],
    resolve: {
      alias: {
        vue$: "vue/dist/vue.esm.js",
        '@': resolve('src')
      }
    }
  },
  chainWebpack(config) {
    config.plugins.delete('preload') // TODO: need test
    config.plugins.delete('prefetch') // TODO: need test
    // set svg-sprite-loader
    config.module
      .rule('svg')
      .exclude.add(resolve('src/icons'))
      .end()
    config.module
      .rule('icons')
      .test(/\.svg$/)
      .include.add(resolve('src/icons'))
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({
        symbolId: 'icon-[name]'
      })
      .end()

    // config.module.rule('fonts').use('url-loader').loader('url-loader').options({}).end();
    config.module.rule('images').use('url-loader').loader('url-loader').options({}).end();

    // set preserveWhitespace
    config.module
      .rule('vue')
      .use('vue-loader')
      .loader('vue-loader')
      .tap(options => {
        options.compilerOptions.preserveWhitespace = true
        return options
      })
      .end()

    config
      // https://webpack.js.org/configuration/devtool/#development
      .when(process.env.NODE_ENV === 'development',
        config => config.devtool('cheap-source-map')
      )

    config
      .when(process.env.NODE_ENV !== 'development',
        config => {
          config
            .plugin('ScriptExtHtmlWebpackPlugin')
            .after('html')
            .use('script-ext-html-webpack-plugin', [{
            // `runtime` must same as runtimeChunk name. default is `runtime`
              inline: /runtime\..*\.js$/
            }])
            .end()
          config
            .optimization.splitChunks({
              chunks: 'all',
              cacheGroups: {
                libs: {
                  name: 'chunk-libs',
                  test: /[\\/]node_modules[\\/]/,
                  priority: 10,
                  chunks: 'initial' // only package third parties that are initially dependent
                },
                elementUI: {
                  name: 'chunk-elementUI', // split elementUI into a single package
                  priority: 20, // the weight needs to be larger than libs and app or it will be packaged into libs or app
                  test: /[\\/]node_modules[\\/]_?element-ui(.*)/ // in order to adapt to cnpm
                },
                commons: {
                  name: 'chunk-commons',
                  test: resolve('src/components'), // can customize your rules
                  minChunks: 3, //  minimum common number
                  priority: 5,
                  reuseExistingChunk: true
                }
              }
            })
          config.optimization.runtimeChunk('single')
        }
      )
  }
}

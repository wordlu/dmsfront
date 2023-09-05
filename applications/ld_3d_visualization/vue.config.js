const { defineConfig } = require('@vue/cli-service')
var path = require("path")
const port = process.env.port || process.env.npm_config_port || 8080 // dev port

function resolve(dir) {
  return path.join(__dirname, dir)
}
module.exports = defineConfig({
  lintOnSave:false,
  devServer: {
    port:port,
    headers: {
      'Access-Control-Allow-Origin': '*'
    },
    open: false,
    // 代理
    proxy: {
      '/api': {
        target: 'http://ptv.liangdao.ai',
        // target: 'http://192.168.1.36:17000',
        changeOrigin: true,
        ws: true,
        pathRewrite:{
          '^/api':'/api'
        }
      },
      // PDF静态
      '/ws/ld_kpi/': {
        target: 'ws://ptv.liangdao.ai',
        // target: 'ws://192.168.1.36:17000',
        changeOrigin: true,
        ws: true,
        pathRewrite:{
          '^/ws/ld_kpi/':'/ws/ld_kpi/'
        }
      }
    }
  },
  transpileDependencies: true,
  chainWebpack(config) {
    // set svg-sprite-loader
    config.module
      .rule('pcd')
      .test('/.pcd$/')
      .exclude.add(path.resolve('src/assets'))
      .end()
      .use('url-loaderr')
      .loader('url-loaderr') // 使用的loader，主要要npm该插件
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
  },
  configureWebpack: {
    plugins: [
      // new webpack.ProvidePlugin({
      //   $: "jquery",
      //   jQuery: "jquery",
      //   "windows.jQuery": "jquery"
      // })
    ]
  }
})

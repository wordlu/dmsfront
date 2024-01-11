//服务引用
// const hostname = '127.0.0.1'
const http_port = 32267

const express = require('express')();
const bodyParser = require('body-parser');
const path = require("node:path");

// websocket
// const expressWs = require('express-ws');
// expressWs(webapp)
//接口引用
const langs = require(path.join(__dirname, '../../src/main/server/api/lang.js'));

// 创建 application/x-www-form-urlencoded 编码解析
express.use(bodyParser.json());
express.use(bodyParser.urlencoded({ extended: true }));

//set http header
express.all("*",function(req,res,next){
  res.header("Access-Control-Allow-Origin","*");
  res.header("Access-Control-Allow-Headers","content-type");
  res.header("Access-Control-Allow-Methods","DELETE,PUT,POST,GET,OPTIONS");
  if (req.method.toLowerCase() == 'options')
    res.send(200);
  else next();
})

//import doctors
express.use('/langs', langs);

//服务监听
express.listen(http_port,function () {
  console.log(`http server IP: http://${121}:${http_port}`);
});

module.exports = express;
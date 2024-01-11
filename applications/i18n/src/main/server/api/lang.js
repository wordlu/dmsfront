const express = require('express');
let router = express.Router();
const fs = require('fs-extra');
const xlsx = require("xlsx");
const path = require("node:path");

router.post(`/export/excel`, async (req,res)=>{
  const {Sheets,SheetNames} = xlsx.readFile(req.body.path,{})
  let langs = {}
  SheetNames.forEach(item => {
    const arr = xlsx.utils.sheet_to_json(Sheets[item],{ header: 2 })
    langs = handleLangs(arr,langs)
  }) 
  res.send({result:langs});
})

router.post(`/export/langs`, async (req,res)=>{
  let fileType = ['en','zh','jp']
  const classificationLang = (json,lang)=>{
    let output = {}
    for(let key in json){
      output[key]={}
      for(let i=0;i<json[key].length;i++){
        output[key][json[key][i].zh] = json[key][i][lang]
      }
    }
    return output;
  }

  const classificationLangCode = (json,lang)=>{
    let output = {}
    for(let key in json){
      output[key]={}
      for(let i=0;i<json[key].length;i++){
        output[key] = json[key][i][lang]
      }
    }
    return output;
  }

  for(let key in req.body.json){
    let dir = path.join(req.body.path,key);
    fs.ensureDirSync(dir);
    for(let i=0;i<fileType.length;i++){
      let file = path.join(dir,`${fileType[i]}.json`);
      fs.ensureFileSync(file);
      let json;
      if(key == 'statusCode'){
        json = classificationLangCode(req.body.json[key],fileType[i]);
      }else{
        json = classificationLang(req.body.json[key],fileType[i]);
      }
      
      fs.outputFile(file,JSON.stringify(json));
    }
  }
  res.send({result:'ok'});
})

function handleLangs(arr,langs) {
  let langtype = [
    'zh','en','jp','中文','英语','日语'
  ]

  const classification=(i)=>{
    langtype.forEach((item,index)=>{
      if(arr[i].hasOwnProperty(item)){
        let len = langs[arr[i].project][arr[i].page].length - 1;
        if(item == 'zh' || item == '中文'){
          langs[arr[i].project][arr[i].page][len]['zh'] = arr[i][item]?arr[i][item]:arr[i]['中文']
        }
        if(item == 'en' || item == '英语'){
          langs[arr[i].project][arr[i].page][len]['en'] = arr[i][item]?arr[i][item]:arr[i]['英语']
        }
        if(item == 'jp' || item == '日语'){
          langs[arr[i].project][arr[i].page][len]['jp'] = arr[i][item]?arr[i][item]:arr[i]['日语']
        }
      }
    })
  }

  const classificationCode=(i)=>{
    langtype.forEach((item,index)=>{
      if(arr[i].hasOwnProperty(item)){
        let len = langs[arr[i].type][arr[i].status_code].length - 1;
        if(item == 'zh' || item == '中文'){
          langs[arr[i].type][arr[i].status_code][len]['zh'] = arr[i][item]?arr[i][item]:arr[i]['中文']
        }
        if(item == 'en' || item == '英语'){
          langs[arr[i].type][arr[i].status_code][len]['en'] = arr[i][item]?arr[i][item]:arr[i]['英语']
        }
        if(item == 'jp' || item == '日语'){
          langs[arr[i].type][arr[i].status_code][len]['jp'] = arr[i][item]?arr[i][item]:arr[i]['日语']
        }
      }
    })
  }
  
  for(let i=0;i<arr.length;i++){
    if(arr[i].project){
      if(langs[arr[i].project]){
        if(!langs[arr[i].project][arr[i].page]){
          langs[arr[i].project][arr[i].page] = new Array()
        }
        langs[arr[i].project][arr[i].page].push({})
        classification(i)
      }else{
        langs[arr[i].project] = new Object()
        langs[arr[i].project][arr[i].page] = new Array()
        langs[arr[i].project][arr[i].page].push({})
        classification(i)
      }
    }else if(arr[i].type){
      if(langs[arr[i].type]){
        if(!langs[arr[i].type][arr[i].status_code]){
          langs[arr[i].type][arr[i].status_code] = new Array()
        }
        langs[arr[i].type][arr[i].status_code].push({})
        classificationCode(i)
      }else{
        langs[arr[i].type] = new Object()
        langs[arr[i].type][arr[i].status_code] = new Array()
        langs[arr[i].type][arr[i].status_code].push({})
        classificationCode(i)
      }
    }
  }
  return langs;
}

module.exports = router
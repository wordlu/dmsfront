const store = {
  prefixs:[
    {
      prefix:"/ld_dms_server/ld_dm",
      alias:'common',
      note:"系统默认前缀"
    },{
      prefix:"/ld_man_hour/models",
      alias:'dailyReport',
      note:"日报管理系统前缀"
    },{
      prefix:"/ca_dms/models",
      alias:'dms',
      note:"长安项目前缀"
    },{
      prefix:"/label_ca_dms/models",
      alias:'labelCa',
      note:"长安标注平台前缀"
    },{
      prefix:"/label_dms/models",
      alias:'label',
      note:"标注平台前缀"
    },
    {
      prefix:"/ld_front/micro_frontend",
      alias:'system',
      note:"前端数据库配置接口前缀"
    },
    {
      prefix:"http://sso.10.86.14.200.nip.io/api/ld_front/micro_frontend",
      alias:'ssoSystem',
      api:'ssoSystemApi',
      note:"sso前端数据库配置接口前缀"
    }
  ]
}

export default store;
import { QWebChannel } from './qwebchannel.js'
// console.log(window.qt,'window.qt')
// new QWebChannel(window.qt.webChannelTransport, function(channel)
//   {
//     context = channel.objects.context;
//   }
// );

class qwebMsg {
  init(){
    if (typeof qt != 'undefined')
    {
      new QWebChannel(qt.webChannelTransport, function(channel)
        {
          window.Context = channel.objects.Context;
        }
      );
    }
    else
    {
      console.error("qt is not defined!!");
    }
  }
  sendMsg(params){
    window.Context.ctx_alfred_test(params);
  }
}

const qtwebMsg = new qwebMsg();
export default qtwebMsg;
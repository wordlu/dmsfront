<template>
  <div class="canvas">
    <canvas :id="'canvas'+id" style="width:100%;height:100%;background-color: #cccccc;"></canvas>
  </div>
</template>

<script>
import testJson from './test.json'
export default {
  props:{
    canvasProps:{
      type:Object
    },
    id:{
      type:String
    },
    obj_frame_id:{
      type:Number
    },
    indexs:{
      type:Number
    }
  },
  data(){
    return{
      testJson,
      ctx:null,
      jsonList:null,
      drawData:null
    }
  },
  watch:{
    obj_frame_id(newVal,oldVal){
      let self = this
      self.ctx.translate(0,-250/4);
      self.ctx.clearRect(0, 0, $('#canvas'+this.id).width() * 2, $('#canvas'+this.id).height() * 2);      
      if(self.canvasProps.data.length>0){
        self.drawArg(self.indexs)
      }
    },
    // 'canvasProps.obj_frame_id':{
    //   handler(newVal,oldVal){
    //     console.log(newVal,'数据变了呢')
    //   },
    //   deep:true
    // }
  },
  mounted(){
    let self =this
    self.$nextTick(()=>{
      self.jsonList = self.canvasProps.data
      self.initCanvas()
    })
  },
  methods:{
    initCanvas(){
      let canvas = document.getElementById('canvas'+this.id)
      canvas.width = $('#canvas'+this.id).width()
      canvas.height = $('#canvas'+this.id).height()
      this.ctx = canvas.getContext('2d')
      // this.ctx.strokeRect(50,50,50,50);
      if(this.canvasProps.data.length>0){
        this.drawArg(this.indexs)
      }

      // this.ctx.arc(0,0,10,0,2*Math.PI);
		  // this.ctx.stroke();

    },
    coordinateTransformation(ctx,maxPosX,minPosX,maxPosY,minPosY){
      // 获取x y轴max min的差值 以x为准
      this.coefficientY = $('#canvas'+this.id).height() / maxPosY 
      this.coefficientX = (($('#canvas'+this.id).width()) / maxPosX ) / 1.5
      ctx.translate(0,250/4);
      // ctx.rotate(this.getRad(180));
      // ctx.scale(-1,1);
      this.drawObj()
    },
    getRad(degree){
      return degree/180*Math.PI;
    },
    drawArg(index){
      let maxPosX;
      let minPosX;
      let maxPosY;
      let minPosY;
      let xList = []
      let yList = []
      this.drawData = this.jsonList[index].name
      this.drawData.forEach((item,index)=>{
        if(item.obj_x_dut !== '' && item.obj_y_dut !== '' && item.obj_x_ref !== '' && item.obj_y_ref !== ''){
          xList.push(item.obj_x_dut)
          xList.push(item.obj_x_ref)
          yList.push(item.obj_y_dut)
          yList.push(item.obj_y_ref)
        }
      })
      maxPosX = Math.max(...xList)
      minPosX = Math.min(...xList)
      maxPosY = Math.max(...yList)
      minPosY = Math.min(...yList)
      this.coordinateTransformation(this.ctx,maxPosX,minPosX,maxPosY,minPosY)
    },
    drawObj(){
      this.drawRef(this.ctx,this.drawData)
      this.drawDut(this.ctx,this.drawData)
    },
    drawRef(ctx,drawData){
      console.log(drawData,'drawData')
      drawData.forEach((item,index)=>{
        if(item.obj_id_ref !== null){
          ctx.save()
          ctx.beginPath()
          if(item.match_type == 'tp'){
            ctx.strokeStyle = '#1AB066';
          }else if(item.match_type == 'fn'){
            ctx.strokeStyle = '#DC4156';
          }
          ctx.lineWidth = 3;
          ctx.rect(
              item.obj_x_ref*this.coefficientX,
              -item.obj_y_ref*this.coefficientX,
              40,
              40
          );
          ctx.stroke();
          ctx.save()
          ctx.beginPath()
          if(item.match_type == 'tp'){
            ctx.fillStyle = '#1AB066';
          }else if(item.match_type == 'fn'){
            ctx.fillStyle = '#DC4156';
          }
          ctx.font = '12px "微软雅黑"';
          ctx.lineWidth = 1;
          ctx.textAlign = "center";                 //设置字体对齐的方式
          ctx.fillText(item.obj_id_ref,item.obj_x_ref*this.coefficientX + 20,-item.obj_y_ref*this.coefficientX + 25);
          ctx.stroke();
        }
      })
    },
    drawDut(ctx,drawData){
      drawData.forEach((item,index)=>{
          ctx.save()
          ctx.beginPath()
          ctx.lineWidth = 3;

          if(item.match_type == 'tp'){
            ctx.strokeStyle = '#369aff';
            ctx.rect(
              item.obj_x_dut*this.coefficientX+3,
              -item.obj_y_dut*this.coefficientX+3,
              40,
              40
            );
          }else if(item.match_type == 'fp'){
            ctx.strokeStyle = '#7D61EB';
            ctx.rect(
              item.obj_x_dut*this.coefficientX+3,
              -item.obj_y_dut*this.coefficientX+3,
              40,
              40
            );
          }
          
          ctx.stroke();
          ctx.save()
          ctx.beginPath()

          if(item.match_type == 'tp'){
            ctx.fillStyle = '#369aff';
            ctx.font = '12px "微软雅黑"';
            ctx.lineWidth = 1;
            ctx.textAlign = "center";                 //设置字体对齐的方式
            ctx.fillText(item.obj_id_dut,item.obj_x_dut*this.coefficientX + 22,-item.obj_y_dut*this.coefficientX + 27);
          }else if(item.match_type == 'fp'){
            ctx.fillStyle = '#7D61EB';
            ctx.font = '12px "微软雅黑"';
            ctx.lineWidth = 1;
            ctx.textAlign = "center";                 //设置字体对齐的方式
            ctx.fillText(item.obj_id_dut,item.obj_x_dut*this.coefficientX + 22,-item.obj_y_dut*this.coefficientX + 27);
          }
          
          ctx.stroke();
      })
    },
    transformationwidthAndHeight(){

    },
    filterFrame(){
      let obj = new Array;
      let currentFrame = null
      this.testJson.forEach((item,index) => {
        if(currentFrame == null){
          obj.push({frame_index:parseInt(item.obj_frame_index),data:[item]})
          currentFrame = parseInt(item.obj_frame_index)
        }else{
          if(currentFrame == parseInt(item.obj_frame_index)){
            obj[currentFrame -1].data.push(item)
          }else{
            obj.push({frame_index:parseInt(item.obj_frame_index),data:[item]})
            currentFrame = parseInt(item.obj_frame_index)
          }
        }
      });
      return obj;
    }
  }
}
</script>

<style lang="scss">
.canvas{
  width: 100%;
  height: 250px;
}
</style>
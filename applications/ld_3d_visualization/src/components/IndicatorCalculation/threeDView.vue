<template>
  <div id="threeDView">
    <div id="three"></div>
  </div>
</template>

<script setup>
  import { onMounted , computed , watch  } from 'vue'
	import store from '@/store';
  import * as THREE from 'three'
  import { scene , renderer , setCamera , setControls , renderObjBox , setPointCloud , renderDUTBox } from './library/initThree'
  import elementResizeDetectorMaker from 'element-resize-detector'
  let group;
  //目标物 变量
	let objlist = { //当前帧目标物组合
		objs:new Array()
	}

  let allGroup = { //当前帧目标物组合
		list:new Array()
	}

  let dutAllGroup = { //当前帧目标物组合
		list:new Array()
	}
  
	const frame_idx = computed(()=>{
		return store.getters.frame_idx;
	})

  const countFrame = computed(()=>{
		return store.getters.countFrame;
	})

  const csvRows = computed(()=>{
		return store.getters.csvRows;
	})

	watch(frame_idx, (newVal, oldVal) => {
    if(countFrame.value > 0){
      let currentObjs = csvRows.value.filter(item=>{
        return parseInt(item.obj_frame_index) == newVal
      })
      objlist.objs = currentObjs
      allGroup = renderObjBox(objlist,allGroup)
      dutAllGroup = renderDUTBox(objlist,dutAllGroup)
      if(allGroup.list.length > 0){
        for(let i=1;i<allGroup.list.length;i++){
          if(i+2 == newVal - 1){
            allGroup.list[i].forEach((item,index)=>{
              group.remove(allGroup[`allGroup_${i}_${index}`])
            })
          }else if(i+2 == newVal){
            allGroup.list[i].forEach((item,index)=>{
              allGroup[`allGroup_${i}_${index}`] = new THREE.Group();
              allGroup[`allGroup_${i}_${index}`].add(item.mesh)
              allGroup[`allGroup_${i}_${index}`].add(item.line)
              group.add(allGroup[`allGroup_${i}_${index}`])
            })
          }
        }
      }

      if(dutAllGroup.list.length > 0){
        for(let i=1;i<dutAllGroup.list.length;i++){
          if(i+2 == newVal - 1){
            dutAllGroup.list[i].forEach((item,index)=>{
              group.remove(dutAllGroup[`allGroup_${i}_${index}`])
            })
          }else if(i+2 == newVal){
            dutAllGroup.list[i].forEach((item,index)=>{
              dutAllGroup[`allGroup_${i}_${index}`] = new THREE.Group();
              dutAllGroup[`allGroup_${i}_${index}`].add(item.mesh)
              dutAllGroup[`allGroup_${i}_${index}`].add(item.line)
              group.add(dutAllGroup[`allGroup_${i}_${index}`])
            })
          }
        }
      }
    }
	}, {immediate:true,deep:true});
  const initThree = async () =>{
    let width = document.getElementById('threeDView').offsetWidth;
    let height = document.getElementById('threeDView').offsetHeight;
    let threeDom = document.getElementById('three')
    let offsetW = document.getElementById('cameraVideo').offsetWidth
    let camera =  setCamera(width,height)
    group = new THREE.Group();
    scene.add(group);
    
    renderer.setSize(width,height)
    renderer.render(scene,camera)
    setControls(camera)
    document.getElementById('three')?.appendChild(renderer.domElement)

    setPointCloud();

    var animate = function () {
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
      if (resizeRendererToDisplaySize(renderer)) {
        const { clientWidth, clientHeight } = renderer.domElement;
        camera.aspect = clientWidth / clientHeight; // camera.aspect是 相机视口的宽高比
        camera.updateProjectionMatrix(); // 更新透视投影矩阵。
      }
      renderer.render(scene, camera);
    }; 
        
    animate();

    // windows
    function onWindowResize() {
      camera.aspect = document.getElementById('threeDView').offsetWidth / document.getElementById('threeDView').offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(document.getElementById('threeDView').offsetWidth, document.getElementById('threeDView').offsetHeight);
    }
    window.onresize = onWindowResize;

    // dom
    let erd = elementResizeDetectorMaker();
    erd.listenTo(document.getElementById("threeDView"), () => {
      setTimeout(()=>{
        camera.aspect = document.getElementById('threeDView').offsetWidth / document.getElementById('threeDView').offsetHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(document.getElementById('threeDView').offsetWidth, document.getElementById('threeDView').offsetHeight);
      },1)
    });

    threeDom.addEventListener("mousemove", onDocumentMouseMove, false );
    // threeDom.addEventListener("mouseout", onDocumentMouseout, false );

    var selectedObject = [];
    function onDocumentMouseMove( event ) {
      event.preventDefault();

      var intersects = getIntersects( event.layerX, event.layerY );
      if (intersects.length > 0) {
        intersects.forEach((item,index)=>{
          selectedObject.push(item.object)
          item.object.material.color.set( '#f00' );
        })
      }else{
        selectedObject.forEach((item,index)=>{
          selectedObject.push(item)
          item.material.color.set( '#67C23A' );
        })
        selectedObject = [];
      }
    }

    let raycaster = new THREE.Raycaster();
    var mouseVector = new THREE.Vector3();
    function getIntersects( x, y ) {
      x = ( x / document.getElementById('threeDView').offsetWidth ) * 2 - 1;
      y = - ( y / document.getElementById('threeDView').offsetHeight ) * 2 + 1;
      mouseVector.set( x, y, 0.5 );
      raycaster.setFromCamera( mouseVector, camera );
      return raycaster.intersectObject( group, true );
    }
  }

  const resizeRendererToDisplaySize = async(renderer) =>{
    const { width, height, clientWidth, clientHeight } = renderer.domElement;
    const needResize = width !== clientWidth || height !== clientHeight;
    if (needResize) {
      this.renderer.setSize(clientWidth, clientHeight, false);
    }
    return needResize;
  }

  onMounted(()=>{
    setTimeout(()=>{
      initThree()
    },100)
  })
</script>
<style>
div::-webkit-scrollbar{
  width: 4px;
}
div::-webkit-scrollbar-thumb{
  border-radius: 10px;
  background: rgba(0,0,0,0.2);
  box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
  -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
}
div::-webkit-scrollbar-corner{
  border-radius: 0;
  background: rgba(0,0,0,0.1);
  box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
  -webkit-box-shadow:inset 0 0 5px rgba(0,0,0,0.2);
}
</style>
<style lang="scss">
#threeDView{
  width: 100%;
  height: 100%;
  #three{
    width: 100%;
    height: 100%;
  }
}
</style>
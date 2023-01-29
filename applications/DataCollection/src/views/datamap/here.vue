<template>
  <div id="hereMap">
    <div id="mapContainer" style="width:100%;height:87vh"></div>
  </div>
</template>

<script>
// import H from '@here/maps-api-for-javascript';
export default {
  data(){
    return{

    }
  },
  created(){

  },
  mounted(){
    this.mapView()
  },
  methods:{
    mapView(){
      var platform = new H.service.Platform({
        'apikey': 'E9t1b_PpHtfwZDV4e-il6nuzGm5siQukTBnZz8uP55I'
      });
      // Obtain the default map types from the platform object:
      var defaultLayers = platform.createDefaultLayers();

      // Instantiate (and display) a map object:
      var map = new H.Map(
        document.getElementById('mapContainer'),
        defaultLayers.vector.normal.map,
        {
          zoom: 10,
          center: { lat: 52.5, lng: 13.4 }
      });

      window.addEventListener('resize', () => map.getViewPort().resize());

      var ui = H.ui.UI.createDefault(map, defaultLayers);

      // Enable the event system on the map instance:
      var mapEvents = new H.mapevents.MapEvents(map);

      // Add event listener:
      map.addEventListener('tap', function(evt) {
          // Log 'tap' and 'mouse' events:
          console.log(evt);
      });
      // Instantiate a circle object (using the default style):
      var circle = new H.map.Circle({lat: 52.51, lng: 13.4}, 8000);

      // Add the circle to the map:
      map.addObject(circle);

      // Instantiate the default behavior, providing the mapEvents object:
      var behavior = new H.mapevents.Behavior(mapEvents);
    }
  }
}
</script>

<style lang="scss">

</style>

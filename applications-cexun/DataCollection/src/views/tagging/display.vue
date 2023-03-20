<template>
	<div id="Tagging_display">
		<el-card class="box-card">
			<div slot="header" class="clearfix">
				<span>采集信息展示</span>
			</div>
			<div class="display_box">
				<el-card class="box-card" style="margin-bottom:5px">
					<div class="text item">
						标签总数：{{Tag_number}}
					</div>
				</el-card>            

				<el-card class="box-card" style="margin-bottom:5px">
					<div class="text item">
						开始时间：{{formatter(starttime,"yyyy-MM-dd hh:mm:ss")}}
					</div>
				</el-card>

				<el-card class="box-card" style="margin-bottom:5px">
					<div class="text item">
						结束时间：{{formatter(endtime,"yyyy-MM-dd hh:mm:ss")}}
					</div>
				</el-card>

				<el-card class="box-card">
					<div class="text item">
						采集车：中汽采集车
					</div>
				</el-card>

				<el-card class="box-card">
					<div class="text item">
						采集城市：北京-天津
					</div>
				</el-card>

				<el-card class="box-card">
					<div class="text item">
						采集路线：北京-天津城际-中汽中心
					</div>
				</el-card>
			</div>
		</el-card>
		
		<!-- <el-card class="box-card" style="margin-top:10px">
			<video id="videoElement" controls autoplay muted width="300px" height="200px">    
			</video>
			<button @click="play">播放</button>
		</el-card> -->

		<el-card class="box-card" style="margin-top:10px">
			<span style="font-size:14px;margin-right:5px">场景类检索:</span><el-select v-model="value" placeholder="场景类检索" size="small" style="margin-bottom:7px">
			<el-option
				v-for="item in options"
				:key="item.value"
				:label="item.label"
				:value="item.value">
			</el-option>
		</el-select>
			<el-table
				:data="data.data.data.slice((currentPage - 1) * pagesize, currentPage * pagesize)"
				border
				:height="tableHeight"
				style="width: 100%">
				<el-table-column
					prop="class"
					label="场景类"
					width="180">
				</el-table-column>
				<el-table-column
					prop="type"
					label="场景"
					width="180">
				</el-table-column>
				<el-table-column
					prop="starttime"
					label="开始时间">
				</el-table-column>
				<el-table-column
					prop="endtime"
					label="结束时间">
				</el-table-column>
			</el-table>
			<el-pagination
				background
				layout="prev, pager, next"
				page-size: pagesize
				current-page:currentPage
				@current-change="handleCurrentChange"
				:current-page="currentPage"
				:total="total">
			</el-pagination>
		</el-card>
	</div>
</template>

<script>
import flvjs from 'flv.js'
export default {
	data(){
		return{
			options: [{
				value: '选项1',
				label: '黄金糕'
			}, {
				value: '选项2',
				label: '双皮奶'
			}, {
				value: '选项3',
				label: '蚵仔煎'
			}, {
				value: '选项4',
				label: '龙须面'
			}, {
				value: '选项5',
				label: '北京烤鸭'
			}],
			value: '',
			data:{
    "path":"33",
    "data":{
        "config":{
            "route":34,
            "driver":1,
            "car":9,
            "area":2,
            "recorder":1
        },
        "starttime_utc":"2020-12-3T05:21:40.467Z",
        "endtime_utc":"2020-12-3T07:48:36.363Z",
        "starttime":"2020-12-3 13:21:40.467Z",
        "endtime":"2020-12-3 15:48:36.363Z",
        "data":[
            {
                "class":"Acquisition State",
                "endtime":"2020-12-3 15:48:36.367Z",
                "endtime_utc":"2020-12-3T07:48:36.367Z",
                "err":0,
                "index":1,
                "starttime":"2020-12-3 13:23:30.521Z",
                "starttime_utc":"2020-12-3T05:23:30.521Z",
                "state":1,
                "type":"pause"
            },
            {
                "class":"Acquisition State",
                "endtime":"2020-12-3 15:35:07.519Z",
                "endtime_utc":"2020-12-3T07:35:7.519Z",
                "err":0,
                "index":2,
                "starttime":"2020-12-3 14:16:35.056Z",
                "starttime_utc":"2020-12-3T06:16:35.056Z",
                "state":1,
                "type":"pause"
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:40:21.175Z",
                "endtime_utc":"2020-12-3T06:40:21.175Z",
                "err":0,
                "index":3,
                "starttime":"2020-12-3 14:40:11.175Z",
                "starttime_utc":"2020-12-3T06:40:11.175Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:40:54.495Z",
                "endtime_utc":"2020-12-3T06:40:54.495Z",
                "err":0,
                "index":4,
                "starttime":"2020-12-3 14:40:44.495Z",
                "starttime_utc":"2020-12-3T06:40:44.495Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:41:57.020Z",
                "endtime_utc":"2020-12-3T06:41:57.020Z",
                "err":0,
                "index":5,
                "starttime":"2020-12-3 14:41:47.020Z",
                "starttime_utc":"2020-12-3T06:41:47.020Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:43:00.300Z",
                "endtime_utc":"2020-12-3T06:43:0.300Z",
                "err":0,
                "index":6,
                "starttime":"2020-12-3 14:42:50.300Z",
                "starttime_utc":"2020-12-3T06:42:50.300Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:43:09.612Z",
                "endtime_utc":"2020-12-3T06:43:9.612Z",
                "err":0,
                "index":7,
                "starttime":"2020-12-3 14:42:59.612Z",
                "starttime_utc":"2020-12-3T06:42:59.612Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:43:15.811Z",
                "endtime_utc":"2020-12-3T06:43:15.811Z",
                "err":0,
                "index":8,
                "starttime":"2020-12-3 14:43:05.811Z",
                "starttime_utc":"2020-12-3T06:43:5.811Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:44:01.806Z",
                "endtime_utc":"2020-12-3T06:44:1.806Z",
                "err":0,
                "index":9,
                "starttime":"2020-12-3 14:43:51.806Z",
                "starttime_utc":"2020-12-3T06:43:51.806Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:44:24.235Z",
                "endtime_utc":"2020-12-3T06:44:24.235Z",
                "err":0,
                "index":10,
                "starttime":"2020-12-3 14:44:14.235Z",
                "starttime_utc":"2020-12-3T06:44:14.235Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:44:30.709Z",
                "endtime_utc":"2020-12-3T06:44:30.709Z",
                "err":0,
                "index":11,
                "starttime":"2020-12-3 14:44:20.709Z",
                "starttime_utc":"2020-12-3T06:44:20.709Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:44:34.956Z",
                "endtime_utc":"2020-12-3T06:44:34.956Z",
                "err":0,
                "index":12,
                "starttime":"2020-12-3 14:44:24.956Z",
                "starttime_utc":"2020-12-3T06:44:24.956Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:44:39.968Z",
                "endtime_utc":"2020-12-3T06:44:39.968Z",
                "err":0,
                "index":13,
                "starttime":"2020-12-3 14:44:29.968Z",
                "starttime_utc":"2020-12-3T06:44:29.968Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:44:56.047Z",
                "endtime_utc":"2020-12-3T06:44:56.047Z",
                "err":0,
                "index":14,
                "starttime":"2020-12-3 14:44:46.047Z",
                "starttime_utc":"2020-12-3T06:44:46.047Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:45:14.674Z",
                "endtime_utc":"2020-12-3T06:45:14.674Z",
                "err":0,
                "index":15,
                "starttime":"2020-12-3 14:45:04.674Z",
                "starttime_utc":"2020-12-3T06:45:4.674Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:45:23.337Z",
                "endtime_utc":"2020-12-3T06:45:23.336Z",
                "err":0,
                "index":16,
                "starttime":"2020-12-3 14:45:13.337Z",
                "starttime_utc":"2020-12-3T06:45:13.336Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:45:31.245Z",
                "endtime_utc":"2020-12-3T06:45:31.245Z",
                "err":0,
                "index":17,
                "starttime":"2020-12-3 14:45:21.245Z",
                "starttime_utc":"2020-12-3T06:45:21.245Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:46:13.527Z",
                "endtime_utc":"2020-12-3T06:46:13.527Z",
                "err":0,
                "index":18,
                "starttime":"2020-12-3 14:46:03.527Z",
                "starttime_utc":"2020-12-3T06:46:3.527Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:47:08.842Z",
                "endtime_utc":"2020-12-3T06:47:8.842Z",
                "err":0,
                "index":19,
                "starttime":"2020-12-3 14:46:58.842Z",
                "starttime_utc":"2020-12-3T06:46:58.842Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:47:18.966Z",
                "endtime_utc":"2020-12-3T06:47:18.966Z",
                "err":0,
                "index":20,
                "starttime":"2020-12-3 14:47:08.966Z",
                "starttime_utc":"2020-12-3T06:47:8.966Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:48:11.625Z",
                "endtime_utc":"2020-12-3T06:48:11.625Z",
                "err":0,
                "index":21,
                "starttime":"2020-12-3 14:48:01.625Z",
                "starttime_utc":"2020-12-3T06:48:1.625Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:49:11.121Z",
                "endtime_utc":"2020-12-3T06:49:11.121Z",
                "err":0,
                "index":22,
                "starttime":"2020-12-3 14:49:01.121Z",
                "starttime_utc":"2020-12-3T06:49:1.121Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:49:16.137Z",
                "endtime_utc":"2020-12-3T06:49:16.137Z",
                "err":0,
                "index":23,
                "starttime":"2020-12-3 14:49:06.137Z",
                "starttime_utc":"2020-12-3T06:49:6.137Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:49:46.663Z",
                "endtime_utc":"2020-12-3T06:49:46.663Z",
                "err":0,
                "index":24,
                "starttime":"2020-12-3 14:49:36.663Z",
                "starttime_utc":"2020-12-3T06:49:36.663Z",
                "state":1,
                "type":14
            },
            {
                "class":7,
                "endtime":"2020-12-3 14:50:13.098Z",
                "endtime_utc":"2020-12-3T06:50:13.098Z",
                "err":0,
                "index":25,
                "starttime":"2020-12-3 14:50:03.098Z",
                "starttime_utc":"2020-12-3T06:50:3.098Z",
                "state":1,
                "type":1
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:50:13.098Z",
                "endtime_utc":"2020-12-3T06:50:13.098Z",
                "err":0,
                "index":26,
                "starttime":"2020-12-3 14:50:03.098Z",
                "starttime_utc":"2020-12-3T06:50:3.098Z",
                "state":1,
                "type":11
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:51:16.008Z",
                "endtime_utc":"2020-12-3T06:51:16.08Z",
                "err":0,
                "index":27,
                "starttime":"2020-12-3 14:51:06.008Z",
                "starttime_utc":"2020-12-3T06:51:6.08Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:51:34.001Z",
                "endtime_utc":"2020-12-3T06:51:34.01Z",
                "err":0,
                "index":28,
                "starttime":"2020-12-3 14:51:24.001Z",
                "starttime_utc":"2020-12-3T06:51:24.01Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:52:53.629Z",
                "endtime_utc":"2020-12-3T06:52:53.629Z",
                "err":0,
                "index":29,
                "starttime":"2020-12-3 14:52:43.629Z",
                "starttime_utc":"2020-12-3T06:52:43.629Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:53:11.834Z",
                "endtime_utc":"2020-12-3T06:53:11.834Z",
                "err":0,
                "index":30,
                "starttime":"2020-12-3 14:53:01.834Z",
                "starttime_utc":"2020-12-3T06:53:1.834Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:54:06.839Z",
                "endtime_utc":"2020-12-3T06:54:6.839Z",
                "err":0,
                "index":31,
                "starttime":"2020-12-3 14:53:56.839Z",
                "starttime_utc":"2020-12-3T06:53:56.839Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:55:21.707Z",
                "endtime_utc":"2020-12-3T06:55:21.707Z",
                "err":0,
                "index":32,
                "starttime":"2020-12-3 14:55:11.707Z",
                "starttime_utc":"2020-12-3T06:55:11.707Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:57:47.835Z",
                "endtime_utc":"2020-12-3T06:57:47.835Z",
                "err":0,
                "index":33,
                "starttime":"2020-12-3 14:57:37.835Z",
                "starttime_utc":"2020-12-3T06:57:37.835Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 14:59:21.809Z",
                "endtime_utc":"2020-12-3T06:59:21.809Z",
                "err":0,
                "index":34,
                "starttime":"2020-12-3 14:59:11.809Z",
                "starttime_utc":"2020-12-3T06:59:11.809Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:00:15.757Z",
                "endtime_utc":"2020-12-3T07:0:15.757Z",
                "err":0,
                "index":35,
                "starttime":"2020-12-3 15:00:05.757Z",
                "starttime_utc":"2020-12-3T07:0:5.757Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:00:51.813Z",
                "endtime_utc":"2020-12-3T07:0:51.813Z",
                "err":0,
                "index":36,
                "starttime":"2020-12-3 15:00:41.813Z",
                "starttime_utc":"2020-12-3T07:0:41.813Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:00:56.957Z",
                "endtime_utc":"2020-12-3T07:0:56.957Z",
                "err":0,
                "index":37,
                "starttime":"2020-12-3 15:00:46.957Z",
                "starttime_utc":"2020-12-3T07:0:46.957Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:01:03.435Z",
                "endtime_utc":"2020-12-3T07:1:03.435Z",
                "err":0,
                "index":38,
                "starttime":"2020-12-3 15:00:53.435Z",
                "starttime_utc":"2020-12-3T07:0:53.435Z",
                "state":1,
                "type":14
            },
            {
                "class":20,
                "endtime":"2020-12-3 15:01:40.595Z",
                "endtime_utc":"2020-12-3T07:1:40.595Z",
                "err":0,
                "index":39,
                "starttime":"2020-12-3 15:01:30.595Z",
                "starttime_utc":"2020-12-3T07:1:30.595Z",
                "state":1,
                "type":1
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:01:48.672Z",
                "endtime_utc":"2020-12-3T07:1:48.672Z",
                "err":0,
                "index":40,
                "starttime":"2020-12-3 15:01:38.672Z",
                "starttime_utc":"2020-12-3T07:1:38.672Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3T07:2:15.534Z",
                "endtime_utc":"2020-12-3T07:2:15.534Z",
                "err":0,
                "index":41,
                "starttime":"2020-12-3 15:02:05.534Z",
                "starttime_utc":"2020-12-3T07:2:5.534Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:02:48.632Z",
                "endtime_utc":"2020-12-3T07:2:48.632Z",
                "err":0,
                "index":42,
                "starttime":"2020-12-3 15:02:38.632Z",
                "starttime_utc":"2020-12-3T07:2:38.632Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:03:52.030Z",
                "endtime_utc":"2020-12-3T07:3:52.030Z",
                "err":0,
                "index":43,
                "starttime":"2020-12-3 15:03:42.030Z",
                "starttime_utc":"2020-12-3T07:3:42.030Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:06:03.425Z",
                "endtime_utc":"2020-12-3T07:6:3.425Z",
                "err":0,
                "index":44,
                "starttime":"2020-12-3 15:05:53.425Z",
                "starttime_utc":"2020-12-3T07:5:53.425Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:06:31.251Z",
                "endtime_utc":"2020-12-3T07:6:31.251Z",
                "err":0,
                "index":45,
                "starttime":"2020-12-3 15:06:21.251Z",
                "starttime_utc":"2020-12-3T07:6:21.251Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:07:29.565Z",
                "endtime_utc":"2020-12-3T07:7:29.565Z",
                "err":0,
                "index":46,
                "starttime":"2020-12-3 15:07:19.565Z",
                "starttime_utc":"2020-12-3T07:7:19.565Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:07:42.095Z",
                "endtime_utc":"2020-12-3T07:7:42.095Z",
                "err":0,
                "index":47,
                "starttime":"2020-12-3 15:07:32.095Z",
                "starttime_utc":"2020-12-3T07:7:32.095Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:07:54.816Z",
                "endtime_utc":"2020-12-3T07:7:54.816Z",
                "err":0,
                "index":48,
                "starttime":"2020-12-3 15:07:44.816Z",
                "starttime_utc":"2020-12-3T07:7:44.816Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:08:08.698Z",
                "endtime_utc":"2020-12-3T07:8:8.698Z",
                "err":0,
                "index":49,
                "starttime":"2020-12-3 15:07:58.698Z",
                "starttime_utc":"2020-12-3T07:7:58.698Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:09:05.282Z",
                "endtime_utc":"2020-12-3T07:9:5.282Z",
                "err":0,
                "index":50,
                "starttime":"2020-12-3 15:08:55.282Z",
                "starttime_utc":"2020-12-3T07:8:55.282Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:09:13.657Z",
                "endtime_utc":"2020-12-3T07:9:13.657Z",
                "err":0,
                "index":51,
                "starttime":"2020-12-3 15:09:03.657Z",
                "starttime_utc":"2020-12-3T07:9:3.657Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:09:29.888Z",
                "endtime_utc":"2020-12-3T07:9:29.888Z",
                "err":0,
                "index":52,
                "starttime":"2020-12-3 15:09:19.888Z",
                "starttime_utc":"2020-12-3T07:9:19.888Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:09:56.498Z",
                "endtime_utc":"2020-12-3T07:9:56.498Z",
                "err":0,
                "index":53,
                "starttime":"2020-12-3 15:09:46.498Z",
                "starttime_utc":"2020-12-3T07:9:46.498Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:10:23.182Z",
                "endtime_utc":"2020-12-3T07:10:23.182Z",
                "err":0,
                "index":54,
                "starttime":"2020-12-3 15:10:13.182Z",
                "starttime_utc":"2020-12-3T07:10:13.182Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:10:49.808Z",
                "endtime_utc":"2020-12-3T07:10:49.808Z",
                "err":0,
                "index":55,
                "starttime":"2020-12-3 15:10:39.808Z",
                "starttime_utc":"2020-12-3T07:10:39.808Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:10:58.785Z",
                "endtime_utc":"2020-12-3T07:10:58.785Z",
                "err":0,
                "index":56,
                "starttime":"2020-12-3 15:10:48.785Z",
                "starttime_utc":"2020-12-3T07:10:48.785Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:11:34.085Z",
                "endtime_utc":"2020-12-3T07:11:34.085Z",
                "err":0,
                "index":57,
                "starttime":"2020-12-3 15:11:24.085Z",
                "starttime_utc":"2020-12-3T07:11:24.085Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:12:13.852Z",
                "endtime_utc":"2020-12-3T07:12:13.852Z",
                "err":0,
                "index":58,
                "starttime":"2020-12-3 15:12:03.852Z",
                "starttime_utc":"2020-12-3T07:12:3.852Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:12:24.989Z",
                "endtime_utc":"2020-12-3T07:12:24.989Z",
                "err":0,
                "index":59,
                "starttime":"2020-12-3 15:12:14.989Z",
                "starttime_utc":"2020-12-3T07:12:14.989Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:12:42.866Z",
                "endtime_utc":"2020-12-3T07:12:42.866Z",
                "err":0,
                "index":60,
                "starttime":"2020-12-3 15:12:32.866Z",
                "starttime_utc":"2020-12-3T07:12:32.866Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:12:48.320Z",
                "endtime_utc":"2020-12-3T07:12:48.320Z",
                "err":0,
                "index":61,
                "starttime":"2020-12-3 15:12:38.320Z",
                "starttime_utc":"2020-12-3T07:12:38.320Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:12:58.119Z",
                "endtime_utc":"2020-12-3T07:12:58.119Z",
                "err":0,
                "index":62,
                "starttime":"2020-12-3 15:12:48.119Z",
                "starttime_utc":"2020-12-3T07:12:48.119Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:13:13.218Z",
                "endtime_utc":"2020-12-3T07:13:13.218Z",
                "err":0,
                "index":63,
                "starttime":"2020-12-3 15:13:03.218Z",
                "starttime_utc":"2020-12-3T07:13:3.218Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:13:38.909Z",
                "endtime_utc":"2020-12-3T07:13:38.909Z",
                "err":0,
                "index":64,
                "starttime":"2020-12-3 15:13:28.909Z",
                "starttime_utc":"2020-12-3T07:13:28.909Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:13:52.123Z",
                "endtime_utc":"2020-12-3T07:13:52.123Z",
                "err":0,
                "index":65,
                "starttime":"2020-12-3 15:13:42.123Z",
                "starttime_utc":"2020-12-3T07:13:42.123Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:14:04.363Z",
                "endtime_utc":"2020-12-3T07:14:4.363Z",
                "err":0,
                "index":66,
                "starttime":"2020-12-3 15:13:54.363Z",
                "starttime_utc":"2020-12-3T07:13:54.363Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:14:11.675Z",
                "endtime_utc":"2020-12-3T07:14:11.675Z",
                "err":0,
                "index":67,
                "starttime":"2020-12-3 15:14:01.675Z",
                "starttime_utc":"2020-12-3T07:14:1.675Z",
                "state":1,
                "type":5
            },
            {
                "class":7,
                "endtime":"2020-12-3 15:14:24.120Z",
                "endtime_utc":"2020-12-3T07:14:24.120Z",
                "err":0,
                "index":68,
                "starttime":"2020-12-3 15:14:14.120Z",
                "starttime_utc":"2020-12-3T07:14:14.120Z",
                "state":1,
                "type":1
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:14:24.120Z",
                "endtime_utc":"2020-12-3T07:14:24.120Z",
                "err":0,
                "index":69,
                "starttime":"2020-12-3 15:14:14.120Z",
                "starttime_utc":"2020-12-3T07:14:14.120Z",
                "state":1,
                "type":11
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:14:36.033Z",
                "endtime_utc":"2020-12-3T07:14:36.033Z",
                "err":0,
                "index":70,
                "starttime":"2020-12-3 15:14:26.033Z",
                "starttime_utc":"2020-12-3T07:14:26.033Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:14:50.817Z",
                "endtime_utc":"2020-12-3T07:14:50.817Z",
                "err":0,
                "index":71,
                "starttime":"2020-12-3 15:14:40.817Z",
                "starttime_utc":"2020-12-3T07:14:40.817Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:15:46.683Z",
                "endtime_utc":"2020-12-3T07:15:46.683Z",
                "err":0,
                "index":72,
                "starttime":"2020-12-3 15:15:36.683Z",
                "starttime_utc":"2020-12-3T07:15:36.683Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:15:54.849Z",
                "endtime_utc":"2020-12-3T07:15:54.849Z",
                "err":0,
                "index":73,
                "starttime":"2020-12-3 15:15:44.849Z",
                "starttime_utc":"2020-12-3T07:15:44.849Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:16:00.510Z",
                "endtime_utc":"2020-12-3T07:16:00.510Z",
                "err":0,
                "index":74,
                "starttime":"2020-12-3 15:15:50.510Z",
                "starttime_utc":"2020-12-3T07:15:50.510Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:16:09.484Z",
                "endtime_utc":"2020-12-3T07:16:9.484Z",
                "err":0,
                "index":75,
                "starttime":"2020-12-3 15:15:59.484Z",
                "starttime_utc":"2020-12-3T07:15:59.484Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:16:19.763Z",
                "endtime_utc":"2020-12-3T07:16:19.763Z",
                "err":0,
                "index":76,
                "starttime":"2020-12-3 15:16:09.763Z",
                "starttime_utc":"2020-12-3T07:16:9.763Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:16:36.851Z",
                "endtime_utc":"2020-12-3T07:16:36.851Z",
                "err":0,
                "index":77,
                "starttime":"2020-12-3 15:16:26.851Z",
                "starttime_utc":"2020-12-3T07:16:26.851Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:17:29.288Z",
                "endtime_utc":"2020-12-3T07:17:29.288Z",
                "err":0,
                "index":78,
                "starttime":"2020-12-3 15:17:19.288Z",
                "starttime_utc":"2020-12-3T07:17:19.288Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:18:14.079Z",
                "endtime_utc":"2020-12-3T07:18:14.079Z",
                "err":0,
                "index":79,
                "starttime":"2020-12-3 15:18:04.079Z",
                "starttime_utc":"2020-12-3T07:18:4.079Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:19:28.079Z",
                "endtime_utc":"2020-12-3T07:19:28.079Z",
                "err":0,
                "index":80,
                "starttime":"2020-12-3 15:19:18.079Z",
                "starttime_utc":"2020-12-3T07:19:18.079Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:19:42.020Z",
                "endtime_utc":"2020-12-3T07:19:42.020Z",
                "err":0,
                "index":81,
                "starttime":"2020-12-3 15:19:32.020Z",
                "starttime_utc":"2020-12-3T07:19:32.020Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:20:17.916Z",
                "endtime_utc":"2020-12-3T07:20:17.916Z",
                "err":0,
                "index":82,
                "starttime":"2020-12-3 15:20:07.916Z",
                "starttime_utc":"2020-12-3T07:20:7.916Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:20:38.740Z",
                "endtime_utc":"2020-12-3T07:20:38.740Z",
                "err":0,
                "index":83,
                "starttime":"2020-12-3 15:20:28.740Z",
                "starttime_utc":"2020-12-3T07:20:28.740Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:20:43.238Z",
                "endtime_utc":"2020-12-3T07:20:43.238Z",
                "err":0,
                "index":84,
                "starttime":"2020-12-3 15:20:33.238Z",
                "starttime_utc":"2020-12-3T07:20:33.238Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:20:44.291Z",
                "endtime_utc":"2020-12-3T07:20:44.291Z",
                "err":0,
                "index":85,
                "starttime":"2020-12-3 15:20:34.291Z",
                "starttime_utc":"2020-12-3T07:20:34.291Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:20:58.574Z",
                "endtime_utc":"2020-12-3T07:20:58.574Z",
                "err":0,
                "index":86,
                "starttime":"2020-12-3 15:20:48.574Z",
                "starttime_utc":"2020-12-3T07:20:48.574Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:21:17.926Z",
                "endtime_utc":"2020-12-3T07:21:17.926Z",
                "err":0,
                "index":87,
                "starttime":"2020-12-3 15:21:07.926Z",
                "starttime_utc":"2020-12-3T07:21:7.926Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:21:36.279Z",
                "endtime_utc":"2020-12-3T07:21:36.279Z",
                "err":0,
                "index":88,
                "starttime":"2020-12-3 15:21:26.279Z",
                "starttime_utc":"2020-12-3T07:21:26.279Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:22:05.984Z",
                "endtime_utc":"2020-12-3T07:22:05.984Z",
                "err":0,
                "index":89,
                "starttime":"2020-12-3 15:21:55.984Z",
                "starttime_utc":"2020-12-3T07:21:55.984Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:22:53.283Z",
                "endtime_utc":"2020-12-3T07:22:53.283Z",
                "err":0,
                "index":90,
                "starttime":"2020-12-3 15:22:43.283Z",
                "starttime_utc":"2020-12-3T07:22:43.283Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:23:43.496Z",
                "endtime_utc":"2020-12-3T07:23:43.496Z",
                "err":0,
                "index":91,
                "starttime":"2020-12-3 15:23:33.496Z",
                "starttime_utc":"2020-12-3T07:23:33.496Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:23:45.066Z",
                "endtime_utc":"2020-12-3T07:23:45.066Z",
                "err":0,
                "index":92,
                "starttime":"2020-12-3 15:23:35.066Z",
                "starttime_utc":"2020-12-3T07:23:35.066Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:23:47.517Z",
                "endtime_utc":"2020-12-3T07:23:47.517Z",
                "err":0,
                "index":93,
                "starttime":"2020-12-3 15:23:37.517Z",
                "starttime_utc":"2020-12-3T07:23:37.517Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:24:17.497Z",
                "endtime_utc":"2020-12-3T07:24:17.497Z",
                "err":0,
                "index":94,
                "starttime":"2020-12-3 15:24:07.497Z",
                "starttime_utc":"2020-12-3T07:24:7.497Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:24:57.941Z",
                "endtime_utc":"2020-12-3T07:24:57.941Z",
                "err":0,
                "index":95,
                "starttime":"2020-12-3 15:24:47.941Z",
                "starttime_utc":"2020-12-3T07:24:47.941Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:25:17.679Z",
                "endtime_utc":"2020-12-3T07:25:17.679Z",
                "err":0,
                "index":96,
                "starttime":"2020-12-3 15:25:07.679Z",
                "starttime_utc":"2020-12-3T07:25:7.679Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:25:20.580Z",
                "endtime_utc":"2020-12-3T07:25:20.580Z",
                "err":0,
                "index":97,
                "starttime":"2020-12-3 15:25:10.580Z",
                "starttime_utc":"2020-12-3T07:25:10.580Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:25:29.583Z",
                "endtime_utc":"2020-12-3T07:25:29.583Z",
                "err":0,
                "index":98,
                "starttime":"2020-12-3 15:25:19.583Z",
                "starttime_utc":"2020-12-3T07:25:19.583Z",
                "state":1,
                "type":5
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:25:41.846Z",
                "endtime_utc":"2020-12-3T07:25:41.846Z",
                "err":0,
                "index":99,
                "starttime":"2020-12-3 15:25:31.846Z",
                "starttime_utc":"2020-12-3T07:25:31.846Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:26:16.223Z",
                "endtime_utc":"2020-12-3T07:26:16.223Z",
                "err":0,
                "index":100,
                "starttime":"2020-12-3 15:26:06.223Z",
                "starttime_utc":"2020-12-3T07:26:6.223Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:26:26.833Z",
                "endtime_utc":"2020-12-3T07:26:26.833Z",
                "err":0,
                "index":101,
                "starttime":"2020-12-3 15:26:16.833Z",
                "starttime_utc":"2020-12-3T07:26:16.833Z",
                "state":1,
                "type":12
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:26:28.103Z",
                "endtime_utc":"2020-12-3T07:26:28.103",
                "err":0,
                "index":102,
                "starttime":"2020-12-3 15:26:18.103Z",
                "starttime_utc":"2020-12-3T07:26:18.103Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:26:45.108Z",
                "endtime_utc":"2020-12-3T07:26:45.108Z",
                "err":0,
                "index":103,
                "starttime":"2020-12-3 15:26:35.108Z",
                "starttime_utc":"2020-12-3T07:26:35.108Z",
                "state":1,
                "type":6
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:27:32.978Z",
                "endtime_utc":"2020-12-3T07:27:32.978Z",
                "err":0,
                "index":104,
                "starttime":"2020-12-3 15:27:22.978Z",
                "starttime_utc":"2020-12-3T07:27:22.978Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:28:31.841Z",
                "endtime_utc":"2020-12-3T07:28:31.841Z",
                "err":0,
                "index":105,
                "starttime":"2020-12-3 15:28:21.841Z",
                "starttime_utc":"2020-12-3T07:28:21.841Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:30:01.517Z",
                "endtime_utc":"2020-12-3T07:30:1.517Z",
                "err":0,
                "index":106,
                "starttime":"2020-12-3 15:29:51.517Z",
                "starttime_utc":"2020-12-3T07:29:51.517Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:31:11.953Z",
                "endtime_utc":"2020-12-3T07:31:11.953Z",
                "err":0,
                "index":107,
                "starttime":"2020-12-3 15:31:01.953Z",
                "starttime_utc":"2020-12-3T07:31:1.953Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:31:46.673Z",
                "endtime_utc":"2020-12-3T07:31:46.673Z",
                "err":0,
                "index":108,
                "starttime":"2020-12-3 15:31:36.673Z",
                "starttime_utc":"2020-12-3T07:31:36.673Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:32:00.652Z",
                "endtime_utc":"2020-12-3T07:32:00.652Z",
                "err":0,
                "index":109,
                "starttime":"2020-12-3 15:31:50.652Z",
                "starttime_utc":"2020-12-3T07:31:50.652Z",
                "state":1,
                "type":13
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:34:03.592Z",
                "endtime_utc":"2020-12-3T07:34:3.592Z",
                "err":0,
                "index":110,
                "starttime":"2020-12-3 15:33:53.592Z",
                "starttime_utc":"2020-12-3T07:33:53.592Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:34:33.060Z",
                "endtime_utc":"2020-12-3T07:34:33.060Z",
                "err":0,
                "index":111,
                "starttime":"2020-12-3 15:34:23.060Z",
                "starttime_utc":"2020-12-3T07:34:23.060Z",
                "state":1,
                "type":14
            },
            {
                "class":12,
                "endtime":"2020-12-3 15:35:07.519Z",
                "endtime_utc":"2020-12-3T07:35:7.519Z",
                "err":0,
                "index":112,
                "starttime":"2020-12-3 15:35:04.780Z",
                "starttime_utc":"2020-12-3T07:35:4.780Z",
                "state":1,
                "type":6
            }
        ],
        "textarea":"CT6下午。。。+CT6",
        "task":33,
        "txtname":"2020-12-3-15-48-36.367Z"
    },
    "txtname":"2020-12-3-15-48-36.367Z",
    "task_desc":"北京-天津城际-中汽中心",
    "idtagging_state":"4"
},
			Tag_number:0,
			starttime:'',
			endtime:'',
			car:'',
			route:'',
			area:'',
			pagesize:10,
			total:0,
			tableHeight: window.innerHeight * 0.54,
			currentPage:1,
			flvPlayer:null
		}
	},
	mounted(){
		this.Tagging_info()
		if (flvjs.isSupported()) {
			var videoElement = document.getElementById('videoElement');
			this.flvPlayer = flvjs.createPlayer({
			type: 'flv',
			isLive: true,
			hasAudio: true,
			url: '/api/ld_dm//http://1011.hlsplay.aodianyun.com/demo/game.flv'
			});
			this.play()
		}
	},
	methods:{
		play(){
			this.flvPlayer.attachMediaElement(videoElement);
			this.flvPlayer.load();
			this.flvPlayer.play();
		},
		Tagging_info(){
			this.Tag_number = this.data.data.data.length
			this.total = this.Tag_number
			this.starttime = this.data.data.starttime
			this.endtime = this.data.data.endtime
			this.car = this.data.data.config.car
			this.route = this.data.data.config.route
			this.area = this.data.data.config.area
			this.data.data.data.forEach((item,index)=>{
				item.endtime = this.formatter(item.endtime,"yyyy-MM-dd hh:mm:ss")
				item.starttime = this.formatter(item.starttime,"yyyy-MM-dd hh:mm:ss")
				if(item.class == 1){
					item.class = '天气'
					if(item.type == 1){
						item.type= '晴'
					}else if(item.type == 2){
						item.type= '多云'
					}else if(item.type == 3){
						item.type= '小雨'
					}else if(item.type == 4){
						item.type= '中雨'
					}else if(item.type == 5){
						item.type= '大雨'
					}else if(item.type == 6){
						item.type= '小雪'
					}else if(item.type == 7){
						item.type= '中雪'
					}else if(item.type == 8){
						item.type= '大雪'
					}else if(item.type == 9){
						item.type= '雾'
					}else if(item.type == 10){
						item.type= '雾霾'
					}else if(item.type == 18){
						item.type= '台风'
					}
				}else if(item.class == 3){
					item.class = '道路类型'
					if(item.type == 6){
						item.type= '城区道路'
					}else if(item.type == 13){
						item.type= '城际高速'
					}else if(item.type == 14){
						item.type= '城市快速路'
					}
				}else if(item.class == 7){
					item.class = '交叉口'
					if(item.type == 1){
						item.type= '十字交叉口'
					}
				}else if(item.class == 8){
					item.class = '特殊工况'
					if(item.type == 3){
						item.type= '施工现场'
					}
				}else if(item.class == 12){
					item.class = '工况'
					if(item.type == 5){
						item.type= '切入 左'
					}else if(item.type == 6){
						item.type= '切入 右'
					}else if(item.type == 11){
						item.type= '十字交叉口左转'
					}else if(item.type == 12){
						item.type= '切出 左'
					}else if(item.type == 13){
						item.type= '切出 右'
					}else if(item.type == 14){
						item.type= '跟车'
					}else if(item.type == 15){
						item.type= '车道居中'
					}else if(item.type == 16){
						item.type= '横穿本车道'
					}
				}else if(item.class == 20){
					item.class = 'ADAS功能'
					if(item.type == 1){
						item.type= '超级巡航 开'
					}else if(item.type == 2){
						item.type= '超级巡航 关'
					}else if(item.type == 3){
						item.type= '自适应巡航控制 开'
					}else if(item.type == 4){
						item.type= '自适应巡航控制 关'
					}else if(item.type == 5){
						item.type= '超级巡航 加速'
					}else if(item.type == 6){
						item.type= '超级巡航 减速'
					}
				}else if(item.class == 14){
					item.class = '采集状态'
					if(item.type == 3){
						item.type= '关注点'
					}
				}
			})
		},
		formatter(thistime, fmt) {
      let $this = new Date(thistime)
      let o = {
        'M+': $this.getMonth() + 1,
        'd+': $this.getDate(),
        'h+': $this.getHours()-8,
        'm+': $this.getMinutes(),
        's+': $this.getSeconds(),
        'q+': Math.floor(($this.getMonth() + 3) / 3),
        'S': $this.getMilliseconds()
      }
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, ($this.getFullYear() + '').substr(4 - RegExp.$1.length))
      }
      for (var k in o) {
        if (new RegExp('(' + k + ')').test(fmt)) {
          fmt = fmt.replace(RegExp.$1, (RegExp.$1.length === 1) ? (o[k]) : (('00' + o[k]).substr(('' + o[k]).length)))
        }
      }
      return fmt
		},
		handleSizeChange: function (size) {
      this.pagesize = size;
    },
    handleCurrentChange: function(currentPage){
      this.currentPage = currentPage;
    },
	}
}
</script>

<style lang="scss">
#Tagging_display{
	padding:10px;
	.display_box{
		display:flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		.box-card{
			width: 30%;
			.el-card__body{
				padding: 13px 20px;
			}
		}
	}
	.cell{
    font-size: 13px;
  }
  .el-table th, .el-table td{
    padding: 9px 0;
  }
  .el-card__header{
    padding: 10px 20px;
  }
}

  body .el-table th.gutter{
    display: table-cell!important;
  }
</style>
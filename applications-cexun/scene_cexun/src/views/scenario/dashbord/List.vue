<template>
  <div class="chart">
		<el-card class="box-card">
			<div slot="header" class="clearfix">
				<span>{{$t('sceanrioBank.Coreindicators')}}</span>
			</div>
			<div>
				<el-table
					:data="statisticalInformation.distance"
					border
					:header-cell-style="{ background: '#eef1f6', color: '#606266' }"
					:cell-style="{ background: '#f0f2f5', color: '#606266' }"
					style="width: 100%">
					<el-table-column
						prop="name"
						:label="$t('sceanrioBank.name')"
						width="180">
					</el-table-column>
					<el-table-column
						prop="num"
						:label="$t('sceanrioBank.quantity')"
						width="180">
					</el-table-column>
					<el-table-column
						prop="ProportionToSuperior"
						:label="$t('sceanrioBank.percentageofsuperiors')">
					</el-table-column>
					<el-table-column
						prop="ProportionInTotal"
						:label="$t('sceanrioBank.percentageoftotal')">
					</el-table-column>
				</el-table>
				<el-table
					:data="statisticalInformation.num"
					border
					:header-cell-style="{ background: '#eef1f6', color: '#606266' }"
					:cell-style="{ background: '#f0f2f5', color: '#606266' }"
					style="width: 100%">
					<el-table-column
						prop="name"
						:label="$t('sceanrioBank.name')"
						width="180">
					</el-table-column>
					<el-table-column
						prop="num"
						:label="$t('sceanrioBank.quantity')"
						width="180">
					</el-table-column>
					<el-table-column
						prop="Athousandmiles"
						:label="$t('sceanrioBank.timeKm')">
					</el-table-column>
						<el-table-column
						prop="UnitHour"
						:label="$t('sceanrioBank.timeH')">
					</el-table-column>
				</el-table>
			</div>
		</el-card>
  </div>
</template>

<script>
export default {
  props:{
    statisticalInformation:{
      type:Object
    }
  },
	data(){
		return{
			tableData:[{
          name: '总里程km',
          namber: '20000',
					up: '-',
					Toal: '-'
        }, {
          name: '有效数据里程km',
          namber: '18200',
					up: '91%',
					Toal: '91%'
        },{
          name: '已挖掘里程km',
          namber: '12500',
					up: '69%',
					Toal: '63%'
        },{
          name: '场景库里程km',
          namber: '1928',
					up: '15%',
					Toal: '9%'
        },{
          name: '状态总里程km',
          namber: '32098',
					up: '297%',
					Toal: '160%'
				},],
				tableData2:[{
          name: '总事件数',
          namber: '387.465',
					velocity: '-',
					duration: '-'
        },{
          name: '总状态数',
          namber: '77.493',
					velocity: '-',
					duration: '-'
        },{
          name: 'Obj换道事件',
          namber: '19.373',
					velocity: '-',
					duration: '-'
        },{
          name: 'Obj切入事件',
          namber: '1.292',
					velocity: '-',
					duration: '-'
        }]
		}
	},
	mounted(){
    console.log(this.statisticalInformation,'statisticalInformation.distance')
	},
	methods:{

	}
}
</script>

<style lang="scss">
.chart{
	.el-card__header{
		padding:12px 20px;
		font-size: 13px;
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

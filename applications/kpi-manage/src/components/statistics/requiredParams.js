import { runid } from './setRunid'
// const setRunid = (v) => {
//   debugger
//   runid =  v
// }
const getRunid = () => {
  return runid
}
const overviewParams = {
  allData1Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "kpi_matching_df"
    },
    "chartsType": "normal_chart",
    "xAxisLabels": ["obj_class_dut", "time_bins"],
    "yAxisLabels": [{
      "column": "obj_count",
      "agg": "count"
    }],
    "customParams": {
      "match": [{
        "runid":  getRunid()
      }]
    }
  },
  allData2Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_matching_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["obj_class_ref", "time_bins"],
    "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
    "customParams": {"match": [{"runid":  getRunid()}]}
  },
  allData3Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_matching_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["obj_class_dut"],
    "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
    "customParams": {"match": [{"runid":  getRunid()}]}
  },
  allData4Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_matching_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["obj_class_ref"],
    "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
    "customParams": {"match": [{"runid":  getRunid()}]}
  }
}
const classifyParams = {
  classifyAllData1Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "kpi_res_matrix"
    },
    "chartsType": "normal_chart",
    "xAxisLabels": ["class_type"],
    "yAxisLabels": [{
      "column": "fn",
      "agg": "sum",
      "key": "fn"
    }, {
      "column": "fp",
      "agg": "sum",
      "key": "fp"
    }, {
      "column": "tp",
      "agg": "sum",
      "key": "tp"
    }],
    "customParams": {
      "match": [{
        "runid":  getRunid()
      }]
    }
  },
  classifyAllData2Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "kpi_res_matrix"
    },
    "chartsType": "normal_chart",
    "xAxisLabels": ["class_type"],
    "yAxisLabels": [{
      "column": "class_precision",
      "agg": "sum",
      "key": "class_precision"
    }],
    "customParams": {
      "match": [{
        "runid":  getRunid()
      }]
    }
  },
  classifyAllData3Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "kpi_res_matrix"
    },
    "chartsType": "normal_chart",
    "xAxisLabels": ["class_type"],
    "yAxisLabels": [{
      "column": "recall",
      "agg": "sum",
      "key": "recall"
    }, {
      "column": "precision",
      "agg": "sum",
      "key": "precision"
    }, {
      "column": "macro_p",
      "agg": "sum",
      "key": "macro_p"
    }, {
      "column": "macro_r",
      "agg": "sum",
      "key": "macro_r"
    }, {
      "column": "macro_f1",
      "agg": "sum",
      "key": "macro_f1"
    }],
    "customParams": {
      "match": [{
        "runid":  getRunid()
      }]
    }
  },
  classifyAllData4Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "kpi_confusion_matrix"
    },
    "chartsType": "confusion_matrix_chart",
    "xAxisLabels": ["cat_ref", "cat_dut"],
    "yAxisLabels": [{
      "column": "obj_num",
      "agg": "sum",
      "key": "obj_num"
    }],
    "customParams": {
      "match": [{
        "runid":  getRunid()
      }],
    }
  },
  classifyAllData5Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "kpi_idsw_df"
    },
    "chartsType": "normal_chart",
    "xAxisLabels": ["ref_id", "dut_id", "class_ref", "dur_time"],
    "yAxisLabels": [{
      "column": "idsw_num",
      "agg": "count"
    }],
    "customParams": {
      "match": [{
        "runid": "sensorkpi_pipeline_v1__2023-08-04__10:43:33__BSzQiUNzQfjA9drh8ZA28Y"
      }],
      "sort": {
        "start_time": 1
      }
    }
  },
  timeAllData1Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_matching_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["obj_frame_index"],
    "yAxisLabels": [{"column": "match_tp_sum", "agg": "sum","key": "match_tp"}, {"column": "match_fp_sum", "agg": "sum","key": "match_fp"}, {"column": "match_fn_sum", "agg": "sum","key": "match_fn"}],
    "customParams": {
        "match": [{"runid": runid}],
        "sort": {"obj_frame_index":1},
        "project": {
            "match_tp": {
                "$cond": {
                    "if": {
                        "$eq": ["$match", "tp"]
                    },
                    "then": 1,
                    "else": 0
                }
            },
            "match_fp": {
                "$cond": {
                    "if": {
                        "$eq": ["$match", "fp"]
                    },
                    "then": 1,
                    "else": 0
                }
            },
            "match_fn": {
                "$cond": {
                    "if": {
                        "$eq": ["$match", "fn"]
                    },
                    "then": 1,
                    "else": 0
                }
            },
            "obj_frame_index": 1
        }
    }
  },
  timeAllData2Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["frame_id"],
    "yAxisLabels": [
        {"column": "recall", "agg": "sum","key": "recall"},
        {"column": "precision", "agg": "sum","key": "precision"},
        {"column": "marco_r", "agg": "sum","key": "marco_r"},
        {"column": "marco_p", "agg": "sum","key": "marco_p"},
        {"column": "marco_f1", "agg": "sum","key": "marco_f1"}],
    "customParams": {
        "match": [{"runid": runid}],
        "sort": {"frame_id":1}
    }
  },
  timeAllData3Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["frame_id"],
    "yAxisLabels": [
        {"column": "class_precision", "agg": "sum","key": "class_precision"}],
    "customParams": {
        "match": [{"runid": runid}],
        "sort": {"frame_id":1}
    }
  },
  distanceAllData1Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["dis_bins"],
    "yAxisLabels": [
        {"column": "tp", "agg": "sum","key": "tp"},
        {"column": "fp", "agg": "sum","key": "fp"},
        {"column": "fn", "agg": "sum","key": "fn"}
        ],
    "customParams": {
        "match": [{"runid": runid}],
        "sort": {"dis_bins":1}
    }
  },
  distanceAllData2Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["dis_bins"],
    "yAxisLabels": [
        {"column": "recall", "agg": "sum","key": "recall"},
        {"column": "precision", "agg": "sum","key": "precision"},
        {"column": "marco_r", "agg": "sum","key": "marco_r"},
        {"column": "marco_p", "agg": "sum","key": "marco_p"},
        {"column": "marco_f1", "agg": "sum","key": "marco_f1"}],
    "customParams": {
        "match": [{"runid": runid}],
        "sort": {"dis_bins":1}
    }
  },
  distanceAllData3Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["dis_bins"],
    "yAxisLabels": [
        {"column": "class_precision", "agg": "sum","key": "class_precision"}],
    "customParams": {
        "match": [{"runid": runid}],
        "sort": {"dis_bins":1}
    }
  }
}
const errorIndicatorParams = {
  classifyAllData1Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_res_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["class_type"],
      "yAxisLabels": [
          {"column": "avg_dimension_error", "agg": "sum","key": "avg_dimension_error"},
          {"column": "ase_x", "agg": "sum","key": "ase_x"},
          {"column": "ase_z", "agg": "sum","key": "ase_z"},
          {"column": "ase_y", "agg": "sum","key": "ase_y"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"class_type":1}
      }
  },
  classifyAllData2Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_res_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["class_type"],
      "yAxisLabels": [
          {"column": "avg_velocity_error", "agg": "sum","key": "avg_velocity_error"},
          {"column": "std_velocity_error", "agg": "sum","key": "std_velocity_error"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"class_type":1}
      }
  },
  classifyAllData3Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_res_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["class_type"],
      "yAxisLabels": [
          {"column": "avg_position_error", "agg": "sum","key": "avg_position_error"},
          {"column": "ate_x", "agg": "sum","key": "ate_x"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"class_type":1}
      }
  },
  classifyAllData4Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_res_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["class_type"],
      "yAxisLabels": [
          {"column": "avg_yaw_error", "agg": "sum","key": "avg_yaw_error"},
          {"column": "std_yaw_error", "agg": "sum","key": "std_yaw_error"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"class_type":1}
      }
  },
  timeAllData1Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_dimension_error", "agg": "sum","key": "avg_dimension_error"},
          {"column": "ase_x", "agg": "sum","key": "ase_x"},
          {"column": "ase_z", "agg": "sum","key": "ase_z"},
          {"column": "ase_y", "agg": "sum","key": "ase_y"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"frame_id":1}
      }
  },
  timeAllData2Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_position_error", "agg": "sum","key": "avg_position_error"},
          {"column": "ate_x", "agg": "sum","key": "ate_x"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"frame_id":1}
      }
  },
  timeAllData3Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_velocity_error", "agg": "sum","key": "avg_velocity_error"},
          {"column": "std_velocity_error", "agg": "sum","key": "std_velocity_error"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"frame_id":1}
      }
  },
  timeAllData4Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_yaw_error", "agg": "sum","key": "avg_yaw_error"},
          {"column": "std_yaw_error", "agg": "sum","key": "std_yaw_error"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"frame_id":1}
      }
  },
  distanceAllData1Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_dimension_error", "agg": "sum","key": "avg_dimension_error"},
          {"column": "ase_x", "agg": "sum","key": "ase_x"},
          {"column": "ase_z", "agg": "sum","key": "ase_z"},
          {"column": "ase_y", "agg": "sum","key": "ase_y"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"dis_bins":1}
      }
  },
  distanceAllData2Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_position_error", "agg": "sum","key": "avg_position_error"},
          {"column": "ate_x", "agg": "sum","key": "ate_x"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"dis_bins":1}
      }
  },
  distanceAllData3Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_velocity_error", "agg": "sum","key": "avg_velocity_error"},
          {"column": "std_velocity_error", "agg": "sum","key": "std_velocity_error"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"dis_bins":1}
      }
  },
  distanceAllData4Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_yaw_error", "agg": "sum","key": "avg_yaw_error"},
          {"column": "std_yaw_error", "agg": "sum","key": "std_yaw_error"}
          ],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-09__15:58:22__kLQEYecSFXNTSRS7deoWFq"}],
          "sort": {"dis_bins":1}
      }
  },
}
const frameDistributeParams = {
  "dataSource": {"db_type": "mongo", "table_name": "kpi_grid_pos"},
  "chartsType": "confusion_matrix_chart",
  "xAxisLabels": ["dis_range", "dis_bins_y"],
  "yAxisLabels": [
      {"column": "frames_count_ref", "agg": "sum","key": "frames_count_ref"}],
  "customParams": {
      "match": [
          {"cat": "Truck"},
          {"runid": runid}],
      "sort": {"dis_range":1, "dis_bins_y":1},
      "project": {
          "dis_bins_x": 1,
          "dis_bins_y": 1,
          "frames_count_ref": 1,
          "dis_range": {
              "$multiply": [{"$trunc": { "$divide": ["$dis_bins_x", 7] }}, 7]
          }
      }
  }
}
export {
  // setRunid,
  overviewParams,
  classifyParams,
  errorIndicatorParams,
  frameDistributeParams
}
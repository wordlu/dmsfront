// import { runid } from './setRunid'
// const setRunid = (paramObject, runid) => {
//   for (let key in paramObject) {
//     if (paramObject[key].customParams && paramObject[key].customParams.match && paramObject[key].customParams.match.length > 0) {
//       paramObject[key].customParams.match[0]['runid'] = runid
//     }
//   }
// }
// const getRunid = () => {
//   return runid
// }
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
        "runid": ""
      }]
    }
  },
  allData2Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_matching_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["obj_class_ref", "time_bins"],
    "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
    "customParams": {"match": [{"runid": ""}]}
  },
  allData3Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_matching_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["obj_class_dut"],
    "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
    "customParams": {"match": [{"runid": ""}]}
  },
  allData4Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_matching_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["obj_class_ref"],
    "yAxisLabels": [{"column": "obj_count", "agg": "count"}],
    "customParams": {"match": [{"runid": ""}]}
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
    "yAxisLabels": [
      // {
      // "column": "漏识别",
      // "agg": "sum",
      // "key": "fn"
      // }, 
      // {
      //   "column": "多识别",
      //   "agg": "sum",
      //   "key": "fp"
      // },
      {
        "column": "正确识别",
        "agg": "sum",
        "key": "tp"
      }
  ],
    "customParams": {
      "match": [{
        "runid": ""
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
        "runid": ""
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
    }, 
    // {
    //   "column": "precision",
    //   "agg": "sum",
    //   "key": "precision"
    // }, {
    //   "column": "macro_p",
    //   "agg": "sum",
    //   "key": "macro_p"
    // }, {
    //   "column": "macro_r",
    //   "agg": "sum",
    //   "key": "macro_r"
    // }, {
    //   "column": "macro_f1",
    //   "agg": "sum",
    //   "key": "macro_f1"
    // }
  ],
    "customParams": {
      "match": [{
        "runid": ""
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
        "runid": ""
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
        "runid": ""
      }],
      "sort": {
        "start_time": 1
      }
    }
  },
  timeAllData1TotalParams:{
    "dataSource": {"db_type": "mongo", "table_name": "kpi_matching_df"},
    "chartsType": "count_chart",
    "xAxisLabels": ["obj_frame_index"],
    "yAxisLabels": [{"column": "match_tp_sum", "agg": "sum","key": "match_tp"}, {"column": "match_fp_sum", "agg": "sum","key": "match_fp"}, {"column": "match_fn_sum", "agg": "sum","key": "match_fn"}],
    "customParams": {
        "match": [{"runid": ""}],
        "count": "total",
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
  timeAllData1Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "continue_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "tp", "agg": "sum","key": "tp"},
          //{"column": "fp", "agg": "sum","key": "fp"},
          // {"column": "fn", "agg": "sum","key": "fn"}
      ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"frame_id":1},
          "paging": {
              "limit": 10,
              "offset": 0
          }
      }
  },
  // {
  //   "dataSource": {"db_type": "mongo", "table_name": "kpi_matching_df"},
  //   "chartsType": "normal_chart",
  //   "xAxisLabels": ["obj_frame_index"],
  //   "yAxisLabels": [{"column": "match_tp_sum", "agg": "sum","key": "match_tp"}, {"column": "match_fp_sum", "agg": "sum","key": "match_fp"}, {"column": "match_fn_sum", "agg": "sum","key": "match_fn"}],
  //   "customParams": {
  //       "match": [{"runid": ""}],
  //       "sort": {"obj_frame_index":1},
  //       "paging": {
  //         "limit": 0,
  //         "offset": 0
  //       },
  //       "project": {
  //           "match_tp": {
  //               "$cond": {
  //                   "if": {
  //                       "$eq": ["$match", "tp"]
  //                   },
  //                   "then": 1,
  //                   "else": 0
  //               }
  //           },
  //           "match_fp": {
  //               "$cond": {
  //                   "if": {
  //                       "$eq": ["$match", "fp"]
  //                   },
  //                   "then": 1,
  //                   "else": 0
  //               }
  //           },
  //           "match_fn": {
  //               "$cond": {
  //                   "if": {
  //                       "$eq": ["$match", "fn"]
  //                   },
  //                   "then": 1,
  //                   "else": 0
  //               }
  //           },
  //           "obj_frame_index": 1
  //       }
  //   }
  // },
  timeAllData2TotalParams: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
    "chartsType": "count_chart",
    "xAxisLabels": ["frame_id"],
    "yAxisLabels": [
        {"column": "recall", "agg": "sum","key": "recall"},
        {"column": "precision", "agg": "sum","key": "precision"},
        {"column": "marco_r", "agg": "sum","key": "marco_r"},
        {"column": "marco_p", "agg": "sum","key": "marco_p"},
        {"column": "marco_f1", "agg": "sum","key": "marco_f1"}
    ],
    "customParams": {
        "match": [{"runid": ""}],
        "sort": {"frame_id":1},
        "count": "total",
    }
  },
  timeAllData2Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
    "chartsType": "continue_chart",
    "xAxisLabels": ["frame_id"],
    "yAxisLabels": [
        {"column": "recall", "agg": "sum","key": "recall"},
        // {"column": "precision", "agg": "sum","key": "precision"},
        // {"column": "marco_r", "agg": "sum","key": "marco_r"},
        // {"column": "marco_p", "agg": "sum","key": "marco_p"},
        // {"column": "marco_f1", "agg": "sum","key": "marco_f1"}
      ],
    "customParams": {
        "match": [{"runid": ""}],
        "sort": {"frame_id":1},
        "paging": {
          "limit": 10,
          "offset": 0
        },
    }
  },
  timeAllData3Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
    "chartsType": "continue_chart",
    "xAxisLabels": ["frame_id"],
    "yAxisLabels": [
        {"column": "class_precision", "agg": "sum","key": "class_precision"}],
    "customParams": {
        "match": [{"runid": ""}],
        "sort": {"frame_id":1}
    }
  },
  distanceAllData1TotalParams: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
    "chartsType": "count_chart",
    "xAxisLabels": ["dis_bins"],
    "yAxisLabels": [
        {"column": "tp", "agg": "sum","key": "tp"},
        {"column": "fp", "agg": "sum","key": "fp"},
        {"column": "fn", "agg": "sum","key": "fn"}
        ],
    "customParams": {
        "match": [{"runid": ""}],
        "sort": {"dis_bins":1},
        "count": "total",
    }
  },
  distanceAllData1Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
    "chartsType": "continue_chart",
    "xAxisLabels": ["dis_bins"],
    "yAxisLabels": [
        {"column": "tp", "agg": "sum","key": "tp"},
        // {"column": "fp", "agg": "sum","key": "fp"},
        // {"column": "fn", "agg": "sum","key": "fn"}
        ],
    "customParams": {
        "match": [{"runid": ""}],
        "sort": {"dis_bins":1},
        "project": {
          "tp": 1,
          //"fp": 1,
          //"fn": 1,
          "dis_bins": {
              "$multiply": [{"$trunc": { "$divide": ["$dis_bins", 7] }}, 7]
          }
      }
    }
  },
  distanceAllData2TotalParams: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
    "chartsType": "count_chart",
    "xAxisLabels": ["dis_bins"],
    "yAxisLabels": [
        {"column": "recall", "agg": "sum","key": "recall"},
        {"column": "precision", "agg": "sum","key": "precision"},
        {"column": "marco_r", "agg": "sum","key": "marco_r"},
        {"column": "marco_p", "agg": "sum","key": "marco_p"},
        {"column": "marco_f1", "agg": "sum","key": "marco_f1"}],
    "customParams": {
        "match": [{"runid": ""}],
        "sort": {"dis_bins":1},
        "count": "total",
    }
  },
  distanceAllData2Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
    "chartsType": "continue_chart",
    "xAxisLabels": ["dis_bins"],
    "yAxisLabels": [
        {"column": "recall", "agg": "sum","key": "recall"},
        // {"column": "precision", "agg": "sum","key": "precision"},
        // {"column": "marco_r", "agg": "sum","key": "marco_r"},
        // {"column": "marco_p", "agg": "sum","key": "marco_p"},
        // {"column": "marco_f1", "agg": "sum","key": "marco_f1"}
      ],
    "customParams": {
        "match": [{"runid": ""}],
        "sort": {"dis_bins":1},
        "project": {
          "recall": 1,
          //"marco_r": 1,
          //"marco_p": 1,
          "dis_bins": {
              "$multiply": [{"$trunc": { "$divide": ["$dis_bins", 7] }}, 7]
          }
      }
    }
  },
  distanceAllData3Params: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
    "chartsType": "normal_chart",
    "xAxisLabels": ["dis_bins"],
    "yAxisLabels": [
        {"column": "class_precision", "agg": "sum","key": "class_precision"}],
    "customParams": {
        "match": [{"runid": ""}],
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
          // {"column": "ase_x", "agg": "sum","key": "ase_x"},
          // {"column": "ase_z", "agg": "sum","key": "ase_z"},
          // {"column": "ase_y", "agg": "sum","key": "ase_y"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"class_type":1}
      }
  },
  classifyAllData2Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_res_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["class_type"],
      "yAxisLabels": [
          {"column": "avg_velocity_error", "agg": "sum","key": "avg_velocity_error"},
          // {"column": "std_velocity_error", "agg": "sum","key": "std_velocity_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"class_type":1}
      }
  },
  classifyAllData3Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_res_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["class_type"],
      "yAxisLabels": [
          {"column": "avg_position_error", "agg": "sum","key": "avg_position_error"},
          // {"column": "ate_x", "agg": "sum","key": "ate_x"},
          // {"column": "ate_y", "agg": "sum","key": "ate_y"},
          // {"column": "ate_y", "agg": "sum","key": "ate_y"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"class_type":1}
      }
  },
  classifyAllData4Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_res_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["class_type"],
      "yAxisLabels": [
          {"column": "avg_yaw_error", "agg": "sum","key": "avg_yaw_error"},
          // {"column": "std_yaw_error", "agg": "sum","key": "std_yaw_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"class_type":1}
      }
  },
  timeAllData1TotalParams: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "count_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_dimension_error", "agg": "sum","key": "avg_dimension_error"},
          {"column": "ase_x", "agg": "sum","key": "ase_x"},
          {"column": "ase_z", "agg": "sum","key": "ase_z"},
          {"column": "ase_y", "agg": "sum","key": "ase_y"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"frame_id":1},
          "count": "total",
      }
  },
  // 按时间分段统计轮廓误差
  timeAllData1Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_dimension_error", "agg": "sum","key": "avg_dimension_error"},
          // {"column": "ase_x", "agg": "sum","key": "ase_x"},
          // {"column": "ase_z", "agg": "sum","key": "ase_z"},
          // {"column": "ase_y", "agg": "sum","key": "ase_y"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"frame_id":1},
          "paging": {
            "limit": 10,
            "offset": 0
        },
      }
  },
  timeAllData2TotalParams: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "count_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_position_error", "agg": "sum","key": "avg_position_error"},
          {"column": "ate_x", "agg": "sum","key": "ate_x"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"frame_id":1},
          "count": "total",
      }
  },
  // 按时间分段统计位置误差
  timeAllData2Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_position_error", "agg": "sum","key": "avg_position_error"},
          // {"column": "ate_x", "agg": "sum","key": "ate_x"},
          // {"column": "ate_y", "agg": "sum","key": "ate_y"},
          // {"column": "ate_y", "agg": "sum","key": "ate_y"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"frame_id":1},
          "paging": {
            "limit": 10,
            "offset": 0
          },
      }
  },
  timeAllData3TotalParams: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "count_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_velocity_error", "agg": "sum","key": "avg_velocity_error"},
          {"column": "std_velocity_error", "agg": "sum","key": "std_velocity_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"frame_id":1},
          "count": "total",
      }
  },
  // 按时间分段统计速度误差
  timeAllData3Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_velocity_error", "agg": "sum","key": "avg_velocity_error"},
          // {"column": "std_velocity_error", "agg": "sum","key": "std_velocity_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"frame_id":1},
          "paging": {
            "limit": 10,
            "offset": 0
          },
      }
  },
  timeAllData4TotalParams: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "count_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_yaw_error", "agg": "sum","key": "avg_yaw_error"},
          {"column": "std_yaw_error", "agg": "sum","key": "std_yaw_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"frame_id":1},
          "count": "total",
      }
  },
  // 按时间分段统计方向误差
  timeAllData4Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_ts_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["frame_id"],
      "yAxisLabels": [
          {"column": "avg_yaw_error", "agg": "sum","key": "avg_yaw_error"},
          // {"column": "std_yaw_error", "agg": "sum","key": "std_yaw_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"frame_id":1},
          "paging": {
            "limit": 10,
            "offset": 0
          },
      }
  },
  distanceAllData1TotalParams: {
    "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
    "chartsType": "count_chart",
    "xAxisLabels": ["dis_bins"],
    "yAxisLabels": [
        {"column": "avg_dimension_error", "agg": "sum","key": "avg_dimension_error"},
        {"column": "ase_x", "agg": "sum","key": "ase_x"},
        {"column": "ase_z", "agg": "sum","key": "ase_z"},
        {"column": "ase_y", "agg": "sum","key": "ase_y"}
        ],
    "customParams": {
        "match": [{"runid": ""}],
        "sort": {"dis_bins":1},
        "count": "total",
    }
  },
  distanceAllData1Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_dimension_error", "agg": "sum","key": "avg_dimension_error"},
          // {"column": "ase_x", "agg": "sum","key": "ase_x"},
          // {"column": "ase_z", "agg": "sum","key": "ase_z"},
          // {"column": "ase_y", "agg": "sum","key": "ase_y"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"dis_bins":1},
          // "paging": {
          //   "limit": 10,
          //   "offset": 0
          // },
          "project": {
            "avg_dimension_error": 1,
            //"ase_x": 1,
            //"ase_z": 1,
            "dis_bins": {
                "$multiply": [{"$trunc": { "$divide": ["$dis_bins", 7] }}, 7]
            }
          }
      }
  },
  distanceAllData2TotalParams: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "count_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_position_error", "agg": "sum","key": "avg_position_error"},
          {"column": "ate_x", "agg": "sum","key": "ate_x"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"},
          {"column": "ate_y", "agg": "sum","key": "ate_y"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"dis_bins":1},
          "count": "total",
      }
  },
  distanceAllData2Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_position_error", "agg": "sum","key": "avg_position_error"},
          // {"column": "ate_x", "agg": "sum","key": "ate_x"},
          // {"column": "ate_y", "agg": "sum","key": "ate_y"},
          // {"column": "ate_y", "agg": "sum","key": "ate_y"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"dis_bins":1},
          "project": {
            "avg_position_error": 1,
            "dis_bins": {
                "$multiply": [{"$trunc": { "$divide": ["$dis_bins", 7] }}, 7]
            }
          }
      }
  },
  distanceAllData3TotalParams: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "count_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_velocity_error", "agg": "sum","key": "avg_velocity_error"},
          {"column": "std_velocity_error", "agg": "sum","key": "std_velocity_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"dis_bins":1},
          "count": "total",
      }
  },
  distanceAllData3Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_velocity_error", "agg": "sum","key": "avg_velocity_error"},
          // {"column": "std_velocity_error", "agg": "sum","key": "std_velocity_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"dis_bins":1},
          "project": {
            "avg_velocity_error": 1,
            "dis_bins": {
                "$multiply": [{"$trunc": { "$divide": ["$dis_bins", 7] }}, 7]
            }
          }
      }
  },
  distanceAllData4TotalParams: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "count_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_yaw_error", "agg": "sum","key": "avg_yaw_error"},
          {"column": "std_yaw_error", "agg": "sum","key": "std_yaw_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"dis_bins":1},
          "count": "total",
      }
  },
  distanceAllData4Params: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_pos_df"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["dis_bins"],
      "yAxisLabels": [
          {"column": "avg_yaw_error", "agg": "sum","key": "avg_yaw_error"},
          // {"column": "std_yaw_error", "agg": "sum","key": "std_yaw_error"}
          ],
      "customParams": {
          "match": [{"runid": ""}],
          "sort": {"dis_bins":1},
          "project": {
            "avg_yaw_error": 1,
            "dis_bins": {
                "$multiply": [{"$trunc": { "$divide": ["$dis_bins", 7] }}, 7]
            }
          }
      }
  },
}
const frameDistributeParams = {
  allData: {
      "dataSource": {"db_type": "mongo", "table_name": "kpi_grid_pos"},
      "chartsType": "confusion_matrix_chart",
      "xAxisLabels": ["dis_range", "dis_bins_y"],
      "yAxisLabels": [
          {"column": "frames_count_ref", "agg": "sum","key": "frames_count_ref"}],
      "customParams": {
          "match": [
            {"runid": ""},
            {"cat": ""},
          ],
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
}}
export {
  // setRunid,
  overviewParams,
  classifyParams,
  errorIndicatorParams,
  frameDistributeParams
}
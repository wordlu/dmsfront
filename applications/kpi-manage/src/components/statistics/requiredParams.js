const classifyParams = {
    classifyAllData1Params: {
      "dataSource": {"db_type": "mongo", "table_name": "res_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["class_type"],
      "yAxisLabels":[{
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
      "customParams": {"match": [{"runid": "sensorkpi_pipeline_v1__2023-08-03__09:44:27__j3xD59pq4WCKM8mCkrH4hM"}]}
    },
    classifyAllData2Params: {
      "dataSource": {"db_type": "mongo", "table_name": "res_matrix"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["class_type"],
      "yAxisLabels": [{"column": "class_precision", "agg": "sum","key": "class_precision"}],
      "customParams": {"match": [{"runid": "sensorkpi_pipeline_v1__2023-08-03__09:44:27__j3xD59pq4WCKM8mCkrH4hM"}]}
    },
    classifyAllData3Params: {
      "dataSource": {"db_type": "mongo", "table_name": "res_matrix"},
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
      "customParams": {"match": [{"runid": "sensorkpi_pipeline_v1__2023-08-03__09:44:27__j3xD59pq4WCKM8mCkrH4hM"}]}
    },
    classifyAllData4Params: {
        "dataSource": {"db_type": "mongo", "table_name": "confusion_matrix"},
        "chartsType": "confusion_matrix_chart",
        "xAxisLabels": ["cat_ref", "cat_dut"],
        "yAxisLabels": [{"column": "obj_num", "agg": "sum","key": "obj_num"}],
        "customParams": {
            "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-03__09:44:27__j3xD59pq4WCKM8mCkrH4hM"}],
            }
    },
    classifyAllData5Params: {
      "dataSource": {"db_type": "mongo", "table_name": "idsw_df"},
      "chartsType": "normal_chart",
      "xAxisLabels": ["ref_id", "dut_id", "class_ref","dur_time"],
      "yAxisLabels": [{"column": "idsw_num", "agg": "count"}],
      "customParams": {
          "match": [{"runid": "sensorkpi_pipeline_v1__2023-08-04__10:43:33__BSzQiUNzQfjA9drh8ZA28Y"}],
          "sort": {"start_time":1}
          }
    }
}
export {
  classifyParams,
}
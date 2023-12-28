const projectParams = {
  allData1Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "Task",
      "dbname": "LiangdaoReport"
    },
    "chartsType": "query_chart",
    "xAxisLabels": [
      "name"
    ],
    "yAxisLabels": {
      "column": "sumtime"
    },
    "customQuery": [{
        "$lookup": {
          "from": "Report",
          "localField": "report",
          "foreignField": "_id",
          "as": "reports"
        }
      },
      {
        "$replaceRoot": {
          "newRoot": {
            "$mergeObjects": [{
                "$arrayElemAt": [
                  "$reports",
                  0
                ]
              },
              "$$ROOT"
            ]
          }
        }
      },
      {
        "$project": {
          "reports": 0
        }
      },
      {
        "$match": {
          "$expr": {
            "$and": [{
                "$gte": [
                  "$date",
                  {
                    "$toDate": "&startDateValue"
                  }
                ]
              },
              {
                "$lte": [
                  "$date",
                  {
                    "$toDate": "&endDateValue"
                  }
                ]
              },
              {
                "$gte": [{
                    "$sum": "$reviewstatus"
                  },
                  {
                    "$size": "$reviewstatus"
                  }
                ]
              }
            ]
          },
          "projectkey": "&projectkeyValue"
        }
      },
      {
        "$group": {
          "_id": {
            "account": "$account"
          },
          "sumnortime": {
            "$sum": "$normaltime"
          },
          "sumovertime": {
            "$sum": "$overtime"
          }
        }
      },
      {
        "$project": {
          "account": "$_id.account",
          "sumtime": {
            "$sum": [
              "$sumnortime",
              "$sumovertime"
            ]
          }
        }
      },
      {
        "$lookup": {
          "from": "User",
          "localField": "account",
          "foreignField": "account",
          "as": "user"
        }
      },
      {
        "$replaceRoot": {
          "newRoot": {
            "$mergeObjects": [{
                "$arrayElemAt": [
                  "$user",
                  0
                ]
              },
              "$$ROOT"
            ]
          }
        }
      },
      {
        "$group": {
          "_id": {
            "departmentid": "$departmentid"
          },
          "sumtime": {
            "$sum": "$sumtime"
          }
        }
      },
      {
        "$lookup": {
          "from": "Department",
          "localField": "_id.departmentid",
          "foreignField": "_id",
          "as": "department"
        }
      },
      {
        "$replaceRoot": {
          "newRoot": {
            "$mergeObjects": [{
                "$arrayElemAt": [
                  "$department",
                  0
                ]
              },
              "$$ROOT"
            ]
          }
        }
      },
      {
        "$project": {
          "name": 1,
          "sumtime": {
            "$divide": [
              "$sumtime",
              8
            ]
          }
        }
      }
    ]
  },
  allData2Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "Task",
      "dbname": "LiangdaoReport"
    },
    "chartsType": "query_chart",
    "xAxisLabels": [
      "name"
    ],
    "yAxisLabels": {
      "column": "sumtime"
    },
    "customQuery": [{
        "$lookup": {
          "from": "Report",
          "localField": "report",
          "foreignField": "_id",
          "as": "reports"
        }
      },
      {
        "$replaceRoot": {
          "newRoot": {
            "$mergeObjects": [{
                "$arrayElemAt": [
                  "$reports",
                  0
                ]
              },
              "$$ROOT"
            ]
          }
        }
      },
      {
        "$project": {
          "reports": 0
        }
      },
      {
        "$match": {
          "$expr": {
            "$and": [{
                "$gte": [
                  "$date",
                  {
                    "$toDate": "&startDateValue"
                  }
                ]
              },
              {
                "$lte": [
                  "$date",
                  {
                    "$toDate": "&endDateValue"
                  }
                ]
              },
              {
                "$gte": [{
                    "$sum": "$reviewstatus"
                  },
                  {
                    "$size": "$reviewstatus"
                  }
                ]
              }
            ]
          },
          "projectkey": '&projectkeyValue'
        }
      },
      {
        "$group": {
          "_id": null,
          "sumnortime": {
            "$sum": "$normaltime"
          },
          "sumovertime": {
            "$sum": "$overtime"
          }
        }
      },
      {
        "$project": {
          "sumnortime": {
            "$divide": [
              "$sumnortime",
              8
            ]
          },
          "sumovertime": {
            "$divide": [
              "$sumovertime",
              8
            ]
          }
        }
      },
      {
        "$addFields": {
          "totaltime": {
            "$sum": [
              "$sumnortime",
              "$sumovertime"
            ]
          }
        }
      },
      {
        "$project": {
          "sumnortime": 1,
          "sumovertime": 1
        }
      }
    ]
  },
  allData3Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "Task",
      "dbname": "LiangdaoReport"
    },
    "chartsType": "query_chart",
    "xAxisLabels": [
      "name"
    ],
    "yAxisLabels": {
      "column": "sumtime"
    },
    "customQuery": [{
        "$lookup": {
          "from": "Report",
          "localField": "report",
          "foreignField": "_id",
          "as": "reports"
        }
      },
      {
        "$replaceRoot": {
          "newRoot": {
            "$mergeObjects": [{
                "$arrayElemAt": [
                  "$reports",
                  0
                ]
              },
              "$$ROOT"
            ]
          }
        }
      },
      {
        "$project": {
          "reports": 0
        }
      },
      {
        "$match": {
          "$expr": {
            "$and": [{
                "$gte": [
                  "$date",
                  {
                    "$toDate": "&startDateValue"
                  }
                ]
              },
              {
                "$lte": [
                  "$date",
                  {
                    "$toDate": "&endDateValue"
                  }
                ]
              },
              {
                "$gte": [{
                    "$sum": "$reviewstatus"
                  },
                  {
                    "$size": "$reviewstatus"
                  }
                ]
              }
            ]
          },
          "projectkey": "&projectkeyValue"
        }
      },
      {
        "$group": {
          "_id": {
            "account": "$account"
          },
          "sumnortime": {
            "$sum": "$normaltime"
          },
          "sumovertime": {
            "$sum": "$overtime"
          }
        }
      },
      {
        "$project": {
          "account": "$_id.account",
          "sumtime": {
            "$sum": [
              "$sumnortime",
              "$sumovertime"
            ]
          },
          "sumnortime": 1,
          "sumovertime": 1
        }
      },
      {
        "$sort": {
          "sumtime": -1
        }
      },{"$lookup": {"from": "User", "localField": "account", "foreignField": "account", "as": "users"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$users", 0]}, "$$ROOT"]}}}, {"$project": {"name": 1, "sumnortime": 1, "sumovertime": 1,"sumtime": 1, "_id": 0}}
    ]
  },
  allData4Params: {
    "dataSource": {
      "db_type": "mongo",
      "table_name": "Task",
      "dbname": "LiangdaoReport"
    },
    "chartsType": "query_chart",
    "xAxisLabels": [
      "name"
    ],
    "yAxisLabels": {
      "column": "sumtime"
    },
    "customQuery": [{
        "$lookup": {
          "from": "Report",
          "localField": "report",
          "foreignField": "_id",
          "as": "reports"
        }
      },
      {
        "$replaceRoot": {
          "newRoot": {
            "$mergeObjects": [{
                "$arrayElemAt": [
                  "$reports",
                  0
                ]
              },
              "$$ROOT"
            ]
          }
        }
      },
      {
        "$project": {
          "reports": 0
        }
      },
      {
        "$match": {
          "$expr": {
            "$and": [{
                "$gte": [
                  "$date",
                  {
                    "$toDate": "&startDateValue"
                  }
                ]
              },
              {
                "$lte": [
                  "$date",
                  {
                    "$toDate": "&endDateValue"
                  }
                ]
              },
              {
                "$gte": [{
                    "$sum": "$reviewstatus"
                  },
                  {
                    "$size": "$reviewstatus"
                  }
                ]
              }
            ]
          },
          "projectkey": "&projectkeyValue"
        }
      },
      {
        "$group": {
          "_id": {
            "account": "$account"
          },
          "sumnortime": {
            "$sum": "$normaltime"
          },
          "sumovertime": {
            "$sum": "$overtime"
          }
        }
      },
      {
        "$project": {
          "account": "$_id.account",
          "sumtime": {
            "$sum": [
              "$sumnortime",
              "$sumovertime"
            ]
          },
          "sumnortime": 1,
          "sumovertime": 1
        }
      },
      {
        "$facet": {
          "正常工时": [{
            "$project": {
              "account": "$_id.account",
              "y": {
                "$literal": "正常工时"
              },
              "z": "$sumnortime"
            }
          }],
          "加班工时": [{
            "$project": {
              "account": "$_id.account",
              "y": {
                "$literal": "加班工时"
              },
              "z": "$sumovertime"
            }
          }]
        }
      },
      {
        "$project": {
          "result": {
            "$concatArrays": [
              "$正常工时",
              "$加班工时"
            ]
          }
        }
      },
      {
        "$unwind": "$result"
      },
      {
        "$replaceRoot": {
          "newRoot": "$result"
        }
      },{"$lookup": {"from": "User", "localField": "account", "foreignField": "account", "as": "users"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$users", 0]}, "$$ROOT"]}}}, {"$project": {"name": 1, "y": 1, "z": 1, "_id": 0}}
    ]
  }
}
const departmentParams = {
  allData1Params: {
    "dataSource": {"db_type": "mongo", "table_name": "Task", "dbname": "LiangdaoReport"},
    "chartsType": "query_chart",
    "xAxisLabels": ["name"],
    "yAxisLabels": {"column": "sumtime"},
    "customQuery": [{"$lookup": {"from": "Report", "localField": "report", "foreignField": "_id", "as": "reports"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$reports", 0]}, "$$ROOT"]}}}, {"$project": {"reports": 0}}, {"$match": {"$expr": {"$and": [{"$gte": ["$date", {"$toDate": "&startDateValue"}]}, {"$lte": ["$date", {"$toDate": "&endDateValue"}]}, {"$gte": [{"$sum": "$reviewstatus"}, {"$size": "$reviewstatus"}]}]}}}, {"$lookup": {"from": "User", "localField": "account", "foreignField": "account", "as": "user"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$user", 0]}, "$$ROOT"]}}}, {"$project": {"user": 0}}, {"$match": {"departmentid": "&departmentidValue"}}, {"$group": {"_id": {"projectkey": "$projectkey"}, "sumnortime": {"$sum": "$normaltime"}, "sumovertime": {"$sum": "$overtime"}}}, {"$lookup": {"from": "Project", "localField": "_id.projectkey", "foreignField": "shortname", "as": "project"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$project", 0]}, "$$ROOT"]}}}, {"$project": {"project": 0}}, {"$project": {"name": 1, "sumtime": {"$sum": ["$sumnortime", "$sumovertime"]}}}, {"$project": {"name": 1, "sumtime": {"$divide": ["$sumtime", 8]}}}, {"$sort": {"sumtime": -1}}]
  },
  allData2Params: {
    "dataSource": {"db_type": "mongo", "table_name": "Task", "dbname": "LiangdaoReport"},
    "chartsType": "query_chart",
    "xAxisLabels": ["name"],
    "yAxisLabels": {"column": "sumtime"},
    "customQuery": [{"$lookup": {"from": "Report", "localField": "report", "foreignField": "_id", "as": "reports"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$reports", 0]}, "$$ROOT"]}}}, {"$project": {"reports": 0}}, {"$match": {"$expr": {"$and": [{"$gte": ["$date", {"$toDate": "&startDateValue"}]}, {"$lte": ["$date", {"$toDate": "&endDateValue"}]}, {"$gte": [{"$sum": "$reviewstatus"}, {"$size": "$reviewstatus"}]}]}}}, {"$lookup": {"from": "User", "localField": "account", "foreignField": "account", "as": "user"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$user", 0]}, "$$ROOT"]}}}, {"$project": {"user": 0}}, {"$match": {"departmentid": "&departmentidValue"}}, {"$group": {"_id": null, "sumnortime": {"$sum": "$normaltime"}, "sumovertime": {"$sum": "$overtime"}}}, {"$project": {"sumnortime": {"$divide": ["$sumnortime", 8]}, "sumovertime": {"$divide": ["$sumovertime", 8]}}}, {"$addFields": {"totaltime": {"$sum": ["$sumnortime", "$sumovertime"]}}}, {"$project": {"sumnortime": 1, "sumovertime": 1}}]
  },
  allData3Params: {
    "dataSource": {"db_type": "mongo", "table_name": "Task", "dbname": "LiangdaoReport"},
    "chartsType": "query_chart",
    "xAxisLabels": ["name"],
    "yAxisLabels": {"column": "sumtime"},
    "customQuery":[{"$lookup": {"from": "Report", "localField": "report", "foreignField": "_id", "as": "reports"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$reports", 0]}, "$$ROOT"]}}}, {"$project": {"reports": 0}}, {"$match": {"$expr": {"$and": [{"$gte": ["$date", {"$toDate": "&startDateValue"}]}, {"$lte": ["$date", {"$toDate": "&endDateValue"}]}, {"$gte": [{"$sum": "$reviewstatus"}, {"$size": "$reviewstatus"}]}]}}}, {"$lookup": {"from": "User", "localField": "account", "foreignField": "account", "as": "user"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$user", 0]}, "$$ROOT"]}}}, {"$project": {"user": 0}}, {"$match": {"departmentid": "&departmentidValue"}}, {"$group": {"_id": {"account": "$account"}, "sumnortime": {"$sum": "$normaltime"}, "sumovertime": {"$sum": "$overtime"}}}, {"$project": {"account": "$_id.account", "sumtime": {"$sum": ["$sumnortime", "$sumovertime"]}, "sumnortime": 1, "sumovertime": 1}}, {"$sort": {"sumtime": -1}}, {"$lookup": {"from": "User", "localField": "account", "foreignField": "account", "as": "users"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$users", 0]}, "$$ROOT"]}}}, {"$project": {"name": 1, "sumnortime": 1, "sumovertime": 1,"sumtime": 1, "_id": 0}}]
  },
  allData4Params: {
    "dataSource": {"db_type": "mongo", "table_name": "Task", "dbname": "LiangdaoReport"},
    "chartsType": "query_chart",
    "xAxisLabels": ["name"],
    "yAxisLabels": {"column": "sumtime"},
    "customQuery": [{"$lookup": {"from": "Report", "localField": "report", "foreignField": "_id", "as": "reports"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$reports", 0]}, "$$ROOT"]}}}, {"$project": {"reports": 0}}, {"$match": {"$expr": {"$and": [{"$gte": ["$date", {"$toDate": "&startDateValue"}]}, {"$lte": ["$date", {"$toDate": "&endDateValue"}]}, {"$gte": [{"$sum": "$reviewstatus"}, {"$size": "$reviewstatus"}]}]}}}, {"$lookup": {"from": "User", "localField": "account", "foreignField": "account", "as": "user"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$user", 0]}, "$$ROOT"]}}}, {"$project": {"user": 0}}, {"$match": {"departmentid": "&departmentidValue"}}, {"$group": {"_id": {"projectkey": "$projectkey"}, "sumnortime": {"$sum": "$normaltime"}, "sumovertime": {"$sum": "$overtime"}}}, {"$lookup": {"from": "Project", "localField": "_id.projectkey", "foreignField": "shortname", "as": "project"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$project", 0]}, "$$ROOT"]}}}, {"$project": {"project": 0}}, {"$project": {"name": 1, "sumnortime": 1, "sumovertime": 1}}, {"$facet": {"正常工时": [{"$project": {"name": "$name", "y": {"$literal": "正常工时"}, "z": "$sumnortime"}}], "加班工时": [{"$project": {"name": "$name", "y": {"$literal": "加班工时"}, "z": "$sumovertime"}}]}}, {"$project": {"result": {"$concatArrays": ["$正常工时", "$加班工时"]}}}, {"$unwind": "$result"}, {"$replaceRoot": {"newRoot": "$result"}},{"$project": {"_id": 0}}]
  }
}

const BUParams = {
  allData1Params: {
    "dataSource": {"db_type": "mongo", "table_name": "Task", "dbname": "LiangdaoReport"},
    "chartsType": "query_chart",
    "xAxisLabels": ["name"],
    "yAxisLabels": {"column": "sumtime"},
    "customQuery":[{"$lookup": {"from": "Report", "localField": "report", "foreignField": "_id", "as": "reports"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$reports", 0]}, "$$ROOT"]}}}, {"$project": {"reports": 0}}, {"$match": {"$expr": {"$and": [{"$gte": ["$date", {"$toDate": "&startDateValue"}]}, {"$lte": ["$date", {"$toDate": "&endDateValue"}]}, {"$gte": [{"$sum": "$reviewstatus"}, {"$size": "$reviewstatus"}]}]}}}, {"$lookup": {"from": "User", "localField": "account", "foreignField": "account", "as": "users"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$users", 0]}, "$$ROOT"]}}}, {"$project": {"users": 0}}, {"$lookup": {"from": "Structure", "localField": "departmentid", "foreignField": "department", "as": "structures"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": ["$$ROOT", {"$arrayElemAt": ["$structures", 0]}]}}}, {"$addFields": {"structures_id": {"$arrayElemAt": ["$structures._id", 0]}}}, {"$project": {"structures": 0}}, {"$match": {"$or": [{"structures_id": "&structures_id"}, {"parent": "&parent"}]}}, {"$group": {"_id": {"projectkey": "$projectkey"}, "sumnortime": {"$sum": "$normaltime"}, "sumovertime": {"$sum": "$overtime"}}}, {"$lookup": {"from": "Project", "localField": "_id.projectkey", "foreignField": "shortname", "as": "project"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$project", 0]}, "$$ROOT"]}}}, {"$project": {"project": 0}}, {"$project": {"name": 1, "sumtime": {"$sum": ["$sumnortime", "$sumovertime"]}}}, {"$project": {"name": 1, "sumtime": {"$divide": ["$sumtime", 8]}}}, {"$sort": {"sumtime": -1}}]
  },
  allData2Params: {
    "dataSource": {"db_type": "mongo", "table_name": "Task", "dbname": "LiangdaoReport"},
    "chartsType": "query_chart",
    "xAxisLabels": ["name"],
    "yAxisLabels": {"column": "sumtime"},
    "customQuery":[{"$lookup": {"from": "Report", "localField": "report", "foreignField": "_id", "as": "reports"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$reports", 0]}, "$$ROOT"]}}}, {"$project": {"reports": 0}}, {"$match": {"$expr": {"$and": [{"$gte": ["$date", {"$toDate": "&startDateValue"}]}, {"$lte": ["$date", {"$toDate": "&endDateValue"}]}, {"$gte": [{"$sum": "$reviewstatus"}, {"$size": "$reviewstatus"}]}]}}}, {"$lookup": {"from": "User", "localField": "account", "foreignField": "account", "as": "users"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": [{"$arrayElemAt": ["$users", 0]}, "$$ROOT"]}}}, {"$project": {"users": 0}}, {"$lookup": {"from": "Structure", "localField": "departmentid", "foreignField": "department", "as": "structures"}}, {"$replaceRoot": {"newRoot": {"$mergeObjects": ["$$ROOT", {"$arrayElemAt": ["$structures", 0]}]}}}, {"$addFields": {"structures_id": {"$arrayElemAt": ["$structures._id", 0]}}}, {"$project": {"structures": 0}}, {"$match": {"$or": [{"structures_id": "&structures_id"}, {"parent": "&parent"}]}}, {"$group": {"_id": {"name": "$name"}, "sumnortime": {"$sum": "$normaltime"}, "sumovertime": {"$sum": "$overtime"}}}, {"$project": {"name": 1, "sumtime": {"$sum": ["$sumnortime", "$sumovertime"]}}}, {"$project": {"name": 1, "sumtime": {"$divide": ["$sumtime", 8]}}}, {"$sort": {"sumtime": -1}}]
  }
}
export {
  projectParams,
  departmentParams,
  BUParams
}

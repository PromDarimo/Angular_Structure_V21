import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { flatMap, isArray, isEmpty, map as maps } from 'lodash-es';
import { mergeMap, Observable, of } from 'rxjs';
import { toCamelCaseHash } from '../common/helper';
import { IAbmntOverlayConfig } from '../components/util/overlay/abmnt-overlay';
import { AbmntOverlayService } from '../components/util/overlay/abmnt-overlay.service';
import {
    LINUX_ADD_NEW_JOB_ENDPOINT,
    LINUX_ADD_SERVER,
    LINUX_DELETE_SERVER,
    LINUX_DISABLE_JOB_ENDPOINT,
    LINUX_ENABLE_JOB_ENDPOINT,
    LINUX_HOST_ENDPOINT,
    LINUX_INTERVAL_CHECK_DISABLE,
    LINUX_INTERVAL_CHECK_ENABLE,
    LINUX_JOB_LISTS_ENDPOINT,
    LINUX_PREMODIFY_JOB_ENDPOINT,
    LINUX_REFRESH_JOB,
    LINUX_SERVERS_ENDPOINT,
    LINUX_UPDATE_JOB_ENDPOINT,
    LINUX_UPDATE_SERVER,
    LINUX_VIEW_DETAIL_JOB_ENDPOINT,
    REST_API_ADD_SERVER,
    REST_API_DELETE_SERVER,
    REST_API_HOST_ENDPOINT,
    REST_API_LISTS_ENDPOINT,
    REST_API_SERVERS_ENDPOINT,
    REST_API_UPDATE_SERVER,
    REST_API_VIEW_DETAIL_ENDPOINT
} from '../models/endpoints';
import { EMPTY_STRING } from '../models/main';
import { CoreService } from './core.service';

@Injectable()
export class AbmntMonitoringService {
  constructor(
    private readonly _overlayService: AbmntOverlayService,
    private readonly _coreService: CoreService,
    private readonly _http: HttpClient
  ) {}

  openActionComponent(component: any, data: any) {
    return this._overlayService.open(component, this._getOverlayConfig(data));
  }

  fetchPresetFilter() {
    return this._http.get('/assets/data/preset_filter.json', {});
  }

  fetchLinuxLists(url: string): Observable<any> {
    return this._afterGetDataSuccess({
    "Error": null,
    "Params": null,
    "Data": [
        {
            "ProjectName": "CRCD ACC PRODUCT",
            "JobsStatus": true,
            "Code": "crcdaccproduct_1",
            "Name": "CRCD ACC PRODUCT",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 300,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "crcdaccproduct_1",
            "ProjectSlug": "job_crcd_acc_product",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-22 10:14:53.671",
            "LastExecute": "2026-07-22 10:14:53.806",
            "Status": "1",
            "MaxResponse": 300,
            "Duration": "0.135 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 300,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "CRCD AUTO SETTLE",
            "JobsStatus": true,
            "Code": "crcdautosettle_1",
            "Name": "CRCD AUTO SETTLE #1",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "crcdautosettle_1",
            "ProjectSlug": "job_crcd_auto_settle",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-22 10:16:28.413",
            "LastExecute": "2026-07-22 10:16:28.782",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.369 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "CRCD AUTO SETTLE",
            "JobsStatus": true,
            "Code": "crcdautosettle_2",
            "Name": "CRCD AUTO SETTLE #2",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "crcdautosettle_2",
            "ProjectSlug": "job_crcd_auto_settle",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-16 10:44:28.298",
            "LastExecute": "2026-07-16 10:44:28.339",
            "Status": "0",
            "MaxResponse": 200,
            "Duration": "0.041 sec",
            "Error": false,
            "Type": "S",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "CRCD STATEMENT",
            "JobsStatus": true,
            "Code": "crcdstatement_1",
            "Name": "CRCD STATEMENT #1",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 0,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "crcdstatement_1",
            "ProjectSlug": "job_crcd_statement",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-22 10:16:50.607",
            "LastExecute": "2026-07-22 10:16:50.714",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.107 sec",
            "Error": false,
            "Type": "S",
            "Schedule": {
                "Type": "specific_day",
                "Interval": 0,
                "Times": [
                    "06:00"
                ],
                "Days": [
                    "1"
                ]
            }
        },
        {
            "ProjectName": "CRCDSTATEMENT",
            "JobsStatus": true,
            "Code": "crcdstatement_2",
            "Name": "CRCD STATEMENT #2",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 0,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "crcdstatement_2",
            "ProjectSlug": "job_crcd_statement",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-16 10:44:37.691",
            "LastExecute": "2026-07-16 10:44:37.896",
            "Status": "0",
            "MaxResponse": 200,
            "Duration": "0.205 sec",
            "Error": false,
            "Type": "S",
            "Schedule": {
                "Type": "specific_day",
                "Interval": 0,
                "Times": [],
                "Days": [
                    "1"
                ]
            }
        },
        {
            "ProjectName": "JOB AUTO PROCESSOR",
            "JobsStatus": true,
            "Code": "sch_cqm_trnx",
            "Name": "JOB CQM TRNX",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "sch_cqm_trnx",
            "ProjectSlug": "job_auto_processor",
            "Crontab": "* * * * *",
            "StartExecute": "2026-04-07 11:28:03.980",
            "LastExecute": "2026-04-07 11:28:04.056",
            "Status": "0",
            "MaxResponse": 200,
            "Duration": "0.076 sec",
            "Error": false,
            "Type": "S",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB AUTO PROCESSOR",
            "JobsStatus": true,
            "Code": "sch_tell_trnx",
            "Name": "JOB TELLER TRNX",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "sch_tell_trnx",
            "ProjectSlug": "job_auto_processor",
            "Crontab": "* * * * *",
            "StartExecute": "2025-12-10 11:12:51.784",
            "LastExecute": "2025-12-10 11:12:51.860",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.076 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "time_range",
                "Interval": 10,
                "Times": [
                    "08:00..21:00"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB AUTO PROCESSOR",
            "JobsStatus": true,
            "Code": "job_upd_usr_workbrn",
            "Name": "JOB UPDATE USER BRN",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "job_upd_usr_workbrn",
            "ProjectSlug": "job_auto_processor",
            "Crontab": "* * * * *",
            "StartExecute": "2026-07-22 10:16:28.253",
            "LastExecute": "2026-07-22 10:16:28.489",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.236 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB AUTO PROCESSOR",
            "JobsStatus": true,
            "Code": "job_crcd_req_limit",


"Name": "CREDIT CARD REQ LIMIT",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "job_crcd_req_limit",
            "ProjectSlug": "job_auto_processor",
            "Crontab": "* * * * *",
            "StartExecute": "2026-07-22 10:16:27.424",
            "LastExecute": "2026-07-22 10:16:27.510",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.086 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 30,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB AUTO PROCESSOR",
            "JobsStatus": true,
            "Code": "job_wu_outw",
            "Name": "JOB WU OUTW CHECK FCM STS",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 1800,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "job_wu_outw",
            "ProjectSlug": "job_auto_processor",
            "Crontab": "* * * * *",
            "StartExecute": "2026-07-22 10:16:13.047",
            "LastExecute": "2026-07-22 10:16:13.404",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.357 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 1800,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "Job Automate Notifi",
            "JobsStatus": true,
            "Code": "ctpul_pre_generate",
            "Name": "Run for pre-generate records for send mail",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 3600,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "ctpul_pre_generate",
            "ProjectSlug": "job_automate_notifi",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:00:03.468",
            "LastExecute": "2026-07-22 10:00:03.688",
            "Status": "1",
            "MaxResponse": 1800,
            "Duration": "0.22 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "10:00"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "Job Automate Notifi",
            "JobsStatus": true,
            "Code": "ctpul_push_notifi",
            "Name": "Run for fetch records for send mail",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 3600,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "ctpul_push_notifi",
            "ProjectSlug": "job_automate_notifi",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:12:01.997",
            "LastExecute": "2026-07-22 10:12:02.173",
            "Status": "1",
            "MaxResponse": 1800,
            "Duration": "0.176 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 360,
                "Times": [
                    "8..18"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB BANKPAY",
            "JobsStatus": true,
            "Code": "job_bankpay_coll_trnx",


"Name": "JOB BANKPAY COLLECT TRNX",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 300,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "job_bankpay_coll_trnx",
            "ProjectSlug": "job_bankpay",
            "Crontab": "*/10 * * * *",
            "StartExecute": "2026-07-22 10:15:02.487",
            "LastExecute": "2026-07-22 10:15:02.634",
            "Status": "1",
            "MaxResponse": 500,
            "Duration": "0.147 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 300,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB BANKPAY",
            "JobsStatus": true,
            "Code": "job_bankpay_auto",
            "Name": "JOB BANKPAY AUTO",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 300,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "job_bankpay_auto",
            "ProjectSlug": "job_bankpay",
            "Crontab": "*/10 * * * *",
            "StartExecute": "2026-07-08 19:55:02.367",
            "LastExecute": "2026-07-08 19:55:02.608",
            "Status": "1",
            "MaxResponse": 300,
            "Duration": "0.241 sec",
            "Error": true,
            "Type": "O",
            "Schedule": {
                "Type": "time_range",
                "Interval": 300,
                "Times": [
                    "08:00..19:00"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB CamDx",
            "JobsStatus": true,
            "Code": "push_trnx",
            "Name": "Push transaction",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 3600,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "push_trnx",
            "ProjectSlug": "job_camdx",
            "Crontab": "*****",
            "StartExecute": "2026-07-21 16:00:01.419",
            "LastExecute": "2026-07-21 16:00:27.951",
            "Status": "1",
            "MaxResponse": 1800,
            "Duration": "26.532 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "16:00"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CAMT053 OUT",
            "JobsStatus": true,
            "Code": "pushtrnx",
            "Name": "Push file",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "pushtrnx",
            "ProjectSlug": "job_camt053_out",
            "Crontab": "00 20 ***",
            "StartExecute": "2026-07-22 09:00:02.710",
            "LastExecute": "2026-07-22 09:00:10.761",
            "Status": "1",
            "MaxResponse": 25200,
            "Duration": "8.051 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "09:00"
                ],


"Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CDM",
            "JobsStatus": true,
            "Code": "sync_cdm",
            "Name": "Sync cdm data",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 3600,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "sync_cdm",
            "ProjectSlug": "job_cdm",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 09:46:40.782",
            "LastExecute": "2026-07-22 09:47:03.329",
            "Status": "1",
            "MaxResponse": 30,
            "Duration": "22.547 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 3600,
                "Times": [
                    "*"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CLEAN LOGS",
            "JobsStatus": true,
            "Code": "clean_logs",
            "Name": "JOB CLEAN LOGS",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 3600,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "clean_logs",
            "ProjectSlug": "job_clean_logs",
            "Crontab": "0 * * * *",
            "StartExecute": "2026-07-22 09:46:40.773",
            "LastExecute": "2026-07-22 09:46:58.419",
            "Status": "1",
            "MaxResponse": 3600,
            "Duration": "17.646 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 3600,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CQM",
            "JobsStatus": true,
            "Code": "entry",
            "Name": "Sync transaction",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "entry",
            "ProjectSlug": "job_cqm",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:16:25.359",
            "LastExecute": "2026-07-22 10:16:25.492",
            "Status": "1",
            "MaxResponse": 30,
            "Duration": "0.133 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CQM",
            "JobsStatus": true,
            "Code": "terminalcollected",
            "Name": "Terminal Collected",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "terminalcollected",
            "ProjectSlug": "job_cqm",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:16:02.577",
            "LastExecute": "2026-07-22 10:16:02.776",
            "Status": "1",
            "MaxResponse": 30,
            "Duration": "0.199 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 120,
                "Times": [
                    "07..18"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CRCD EOM",
            "JobsStatus": true,
            "Code":

"jobcrcdeomprc_1",
            "Name": "JOB CRCD EOM #1",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobcrcdeomprc_1",
            "ProjectSlug": "job_crcd_eom",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-04-09 13:44:02.923",
            "LastExecute": "2026-04-09 13:55:51.341",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "708.418 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CRCD EOM",
            "JobsStatus": true,
            "Code": "jobcrcdeomprc_2",
            "Name": "JOB CRCD EOM #2",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobcrcdeomprc_2",
            "ProjectSlug": "job_crcd_eom",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-04-09 13:44:01.944",
            "LastExecute": "2026-04-09 13:55:02.711",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "660.767 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CRCD LATE PAYMENT",
            "JobsStatus": true,
            "Code": "jobcrcdlatepaym_1",
            "Name": "CRCD LATE PAYMENT #1",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobcrcdlatepaym_1",
            "ProjectSlug": "job_crcd_late_payment",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-05-12 11:04:43.854",
            "LastExecute": "2026-05-12 11:08:54.714",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "250.86 sec",
            "Error": true,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CRCD LATE PAYMENT",
            "JobsStatus": true,
            "Code": "jobcrcdlatepaym_2",
            "Name": "CRCD LATE PAYMENT #2",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobcrcdlatepaym_2",
            "ProjectSlug": "job_crcd_late_payment",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-05-12 11:04:43.853",
            "LastExecute": "2026-05-12 11:08:49.675",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "245.822 sec",
            "Error": true,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CREDIT CARD SEND MAIL",
            "JobsStatus": true,
            "Code": "send_reminder_1",
            "Name": "JOB SEND REMINDER #1",
            "Description": null,
            "Note": null,

"Hidden": false,
            "Interval": 300,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "send_reminder_1",
            "ProjectSlug": "job_crcd_send_mail",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-22 10:14:53.657",
            "LastExecute": "2026-07-22 10:14:53.729",
            "Status": "1",
            "MaxResponse": 5000,
            "Duration": "0.072 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 300,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CREDIT CARD SEND MAIL",
            "JobsStatus": true,
            "Code": "send_reminder_2",
            "Name": "JOB SEND REMINDER #2",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 300,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "send_reminder_2",
            "ProjectSlug": "job_crcd_send_mail",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-22 10:14:53.654",
            "LastExecute": "2026-07-22 10:14:53.729",
            "Status": "1",
            "MaxResponse": 5000,
            "Duration": "0.075 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 300,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CREDIT CARD SEND MAIL",
            "JobsStatus": true,
            "Code": "send_statement_1",
            "Name": "JOB SEND STAEMENT #1",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 300,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "send_statement_1",
            "ProjectSlug": "job_crcd_send_mail",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2025-12-02 10:57:34.739",
            "LastExecute": "2025-12-02 10:57:40.330",
            "Status": "1",
            "MaxResponse": 5000,
            "Duration": "5.591 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 300,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB CREDIT CARD SEND MAIL",
            "JobsStatus": true,
            "Code": "send_statement_2",
            "Name": "JOB SEND STAEMENT #2",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 0,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "send_statement_2",
            "ProjectSlug": "job_crcd_send_mail",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2025-12-02 10:57:34.737",
            "LastExecute": "2025-12-02 10:57:40.330",
            "Status": "1",
            "MaxResponse": 5000,
            "Duration": "5.593 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "06:00",
                    "07:00",
                    "08:00"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL CARD",
            "JobsStatus": true,
            "Code": "jobeuplcard_1",
            "Name": "EUPL CARD #1",
            "Description": null,
            "Note": null,

"Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 1,
            "IntervalCheck": true,
            "LogFolder": "jobeuplcard_1",
            "ProjectSlug": "job_eupl_card",
            "Crontab": "3600",
            "StartExecute": "2026-07-22 10:17:05.403",
            "LastExecute": "2026-07-22 10:17:05.629",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.226 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [
                    "*"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL CARD",
            "JobsStatus": true,
            "Code": "jobeuplcard_2",
            "Name": "EUPL CARD #2",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 2,
            "IntervalCheck": true,
            "LogFolder": "jobeuplcard_2",
            "ProjectSlug": "job_eupl_card",
            "Crontab": "3600",
            "StartExecute": "2026-07-22 10:17:05.716",
            "LastExecute": "2026-07-22 10:17:05.848",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.132 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [
                    "*"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL CARD",
            "JobsStatus": true,
            "Code": "jobeuplcard_3",
            "Name": "EUPL CARD #3",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 4,
            "IntervalCheck": true,
            "LogFolder": "jobeuplcard_3",
            "ProjectSlug": "job_eupl_card",
            "Crontab": "3600",
            "StartExecute": "2026-07-22 10:17:05.742",
            "LastExecute": "2026-07-22 10:17:05.876",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.134 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [
                    "*"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL CARD",
            "JobsStatus": true,
            "Code": "jobeuplcard_4",
            "Name": "EUPL CARD #4",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 2,
            "IntervalCheck": true,
            "LogFolder": "jobeuplcard_4",
            "ProjectSlug": "job_eupl_card",
            "Crontab": "3600",
            "StartExecute": "2026-07-22 10:17:05.534",
            "LastExecute": "2026-07-22 10:17:05.690",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.156 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [
                    "*"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL CARD",
            "JobsStatus": true,
            "Code": "jobeuplcard_5",
            "Name": "EUPL CARD #5",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 1,
            "IntervalCheck": true,
            "LogFolder": "jobeuplcard_5",
            "ProjectSlug": "job_eupl_card",
            "Crontab": "3600",
            "StartExecute": "2026-07-22 10:17:05.402",
            "LastExecute": "2026-07-22 10:17:05.622",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.22 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [
                    "*"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL FIN",
            "JobsStatus": true,
            "Code": "jobeuplfin_1",
            "Name": "EUPL FIN #1",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobeuplfin_1",
            "ProjectSlug": "job_eupl_fin",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-06-11 11:59:21.939",
            "LastExecute": "2026-06-11 11:59:24.538",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "2.599 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL FIN",
            "JobsStatus": true,
            "Code": "jobeuplfin_2",
            "Name": "EUPL FIN #2",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobeuplfin_2",
            "ProjectSlug": "job_eupl_fin",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-06-11 09:10:54.048",
            "LastExecute": "2026-06-11 09:10:55.260",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "1.212 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL NORM",
            "JobsStatus": true,
            "Code": "jobeuplnorm_1",
            "Name": "EUPL NORMT #1",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobeuplnorm_1",
            "ProjectSlug": "job_eupl_norm",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-20 11:30:48.151",
            "LastExecute": "2026-07-20 11:30:53.149",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "4.998 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL NORM",
            "JobsStatus": true,
            "Code": "jobeuplnorm_2",
            "Name": "EUPL NORMT #2",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobeuplnorm_2",
            "ProjectSlug": "job_eupl_norm",
            "Crontab": "*/5 * * * *",
            "StartExecute":
            "2026-07-20 15:42:19.853",
            "LastExecute": "2026-07-20 15:42:33.875",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "14.022 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL NORM",
            "JobsStatus": true,
            "Code": "jobeuplnorm_3",
            "Name": "EUPL NORMT #3",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobeuplnorm_3",
            "ProjectSlug": "job_eupl_norm",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-20 16:15:49.504",
            "LastExecute": "2026-07-20 16:15:55.787",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "6.283 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL TRADE",
            "JobsStatus": true,
            "Code": "jobeupltrade_1",
            "Name": "EUPL TRADE #1",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobeupltrade_1",
            "ProjectSlug": "job_eupl_trade",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-06-12 13:43:27.046",
            "LastExecute": "2026-06-12 13:43:31.111",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "4.065 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL TRADE",
            "JobsStatus": true,
            "Code": "jobeupltrade_2",
            "Name": "EUPL TRADE #2",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 1,
            "IntervalCheck": true,
            "LogFolder": "jobeupltrade_2",
            "ProjectSlug": "job_eupl_trade",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-22 10:17:15.313",
            "LastExecute": "2026-07-22 10:17:15.427",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.114 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EUPL TRADE",
            "JobsStatus": true,
            "Code": "jobeupltrade_3",
            "Name": "EUPL TRADE #3",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": true,
            "LogFolder": "jobeupltrade_3",
            "ProjectSlug": "job_eupl_trade",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-06-12 13:43:27.002",
            "LastExecute": "2026-06-12 13:43:31.769",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "4.767 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB EXPENSE AUTO",
            "JobsStatus": true,
            "Code": "jobexpn_1",
            "Name": "JOB EXPENSE AUTO #1",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 4,
            "IntervalCheck": true,
            "LogFolder": "jobexpn_1",
            "ProjectSlug": "job_fin_expn",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-22 10:17:15.861",
            "LastExecute": "2026-07-22 10:17:15.946",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.085 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB GDT DASHBOARD",
            "JobsStatus": true,
            "Code": "alltranx",
            "Name": "Push all trnx status 1",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "alltranx",
            "ProjectSlug": "job_gdt_dashboard",
            "Crontab": "* * * * *",
            "StartExecute": "2026-06-04 09:55:05.881",
            "LastExecute": "2026-06-04 09:55:07.806",
            "Status": "1",
            "MaxResponse": 25200,
            "Duration": "1.925 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "22:30"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB GDT DASHBOARD",
            "JobsStatus": true,
            "Code": "settledtranx",
            "Name": "Push settle trnx with status 2",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "settledtranx",
            "ProjectSlug": "job_gdt_dashboard",
            "Crontab": "* * * * *",
            "StartExecute": "2026-06-04 09:54:49.820",
            "LastExecute": "2026-06-04 09:54:53.297",
            "Status": "1",
            "MaxResponse": 25200,
            "Duration": "3.477 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "17:30"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB GDT DASHBOARD",
            "JobsStatus": true,
            "Code": "manualretry",
            "Name": "Manual auto retry from screen",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "manualretry",
            "ProjectSlug": "job_gdt_dashboard",
            "Crontab": "* * * * *",
            "StartExecute": "2026-07-20 13:50:01.097",
            "LastExecute": "2026-07-20 13:50:04.413",
            "Status": "1",
            "MaxResponse": 25200,
            "Duration": "3.316 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
            "Type": "time_range",
                "Interval": 600,
                "Times": [
                    "08..16"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB GDT DASHBOARD",
            "JobsStatus": true,
            "Code": "retrytransaction",
            "Name": "Auto retry push transaction",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "retrytransaction",
            "ProjectSlug": "job_gdt_dashboard",
            "Crontab": "* * * * *",
            "StartExecute": "2026-07-19 22:50:00.532",
            "LastExecute": "2026-07-19 22:50:02.410",
            "Status": "1",
            "MaxResponse": 25200,
            "Duration": "1.878 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "17:40",
                    "17:50",
                    "22:40",
                    "22:50"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB IBB",
            "JobsStatus": true,
            "Code": "singleq",
            "Name": "Single queue",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 300,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "singleq",
            "ProjectSlug": "job_ibb",
            "Crontab": "*****",
            "StartExecute": "2025-04-01 15:41:02.698",
            "LastExecute": "2025-04-01 15:41:02.893",
            "Status": "1",
            "MaxResponse": 30,
            "Duration": "0.195 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 300,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB IBB",
            "JobsStatus": true,
            "Code": "payrollq",
            "Name": "Payroll queue",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 2,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "payrollq",
            "ProjectSlug": "job_ibb",
            "Crontab": "*****",
            "StartExecute": "2025-06-04 09:02:13.581",
            "LastExecute": "2025-06-04 09:02:13.970",
            "Status": "1",
            "MaxResponse": 30,
            "Duration": "0.389 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 2,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB IBB",
            "JobsStatus": true,
            "Code": "ddq",
            "Name": "Direct Debit queue",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 300,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "ddq",
            "ProjectSlug": "job_ibb",
            "Crontab": "*****",
            "StartExecute": "2025-12-12 14:07:39.786",
            "LastExecute": "2025-12-12 14:07:39.843",
            "Status": "1",
            "MaxResponse": 30,
            "Duration": "0.057 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB INSTANT ACCOUNT",
            "JobsStatus": true,
            "Code": "cncvt_isa",
            "Name": "JOB CNCVT",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 300,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "cncvt_isa",
            "ProjectSlug": "job_isa",
            "Crontab": "*/10 * * * *",
            "StartExecute": "2026-07-22 10:15:48.469",
            "LastExecute": "2026-07-22 10:15:48.665",
            "Status": "1",
            "MaxResponse": 500,
            "Duration": "0.196 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 300,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB INSTANT ACCOUNT",
            "JobsStatus": true,
            "Code": "sync_isa",
            "Name": "JOB SYNC ISA",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "sync_isa",
            "ProjectSlug": "job_isa",
            "Crontab": "*/10 * * * *",
            "StartExecute": "2026-07-22 10:17:25.621",
            "LastExecute": "2026-07-22 10:17:26.253",
            "Status": "1",
            "MaxResponse": 500,
            "Duration": "0.632 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB ISA RWD",
            "JobsStatus": true,
            "Code": "isa_rwd_collect",
            "Name": "JOB ISA RWD COLLECT",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "isa_rwd_collect",
            "ProjectSlug": "job_isa_rwd",
            "Crontab": "*****",
            "StartExecute": "2026-07-21 22:00:00.353",
            "LastExecute": "2026-07-21 22:00:00.874",
            "Status": "1",
            "MaxResponse": 600,
            "Duration": "0.521 sec",
            "Error": true,
            "Type": "O",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "22:00"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB ISA RWD",
            "JobsStatus": true,
            "Code": "isa_rwd_process",
            "Name": "JOB ISA RWD PROCESS",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "isa_rwd_process",
            "ProjectSlug": "job_isa_rwd",
            "Crontab": "*****",
            "StartExecute": "2026-07-21 22:20:03.303",
            "LastExecute": "2026-07-21 22:20:03.482",
            "Status": "1",
            "MaxResponse": 600,
            "Duration": "0.179 sec",
            "Error": true,
            "Type": "O",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "22:20"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB ISA RWD",
            "JobsStatus": true,
            "Code": "isa_rwd_notif",
            "Name": "JOB ISA RWD PUSH NOTIF",
            "Description": null,
            "Note": "",
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "isa_rwd_notif",
            "ProjectSlug": "job_isa_rwd",
            "Crontab": "*****",
            "StartExecute": "2026-07-21 22:40:01.830",
            "LastExecute": "2026-07-21 22:40:01.928",
            "Status": "1",
            "MaxResponse": 600,
            "Duration": "0.098 sec",
            "Error": true,
            "Type": "O",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "22:40"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB KYC",
            "JobsStatus": true,
            "Code": "push_alert",
            "Name": "JOB KYC ALERT",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "push_alert",
            "ProjectSlug": "job_kyc",
            "Crontab": "*/10 * * * *",
            "StartExecute": "2026-07-22 10:17:24.381",
            "LastExecute": "2026-07-22 10:17:24.496",
            "Status": "1",
            "MaxResponse": 500,
            "Duration": "0.115 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB KYC",
            "JobsStatus": true,
            "Code": "push_block",
            "Name": "JOB KYC BLOCK",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "push_block",
            "ProjectSlug": "job_kyc",
            "Crontab": "*/10 * * * *",
            "StartExecute": "2026-07-22 10:17:26.470",
            "LastExecute": "2026-07-22 10:17:26.623",
            "Status": "1",
            "MaxResponse": 500,
            "Duration": "0.153 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB KYC",
            "JobsStatus": true,
            "Code": "push_fc",
            "Name": "JOB KYC FC",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "push_fc",
            "ProjectSlug": "job_kyc",
            "Crontab": "*/10 * * * *",
            "StartExecute": "2026-07-22 10:17:24.412",
            "LastExecute": "2026-07-22 10:17:24.528",
            "Status": "1",
            "MaxResponse": 500,
            "Duration": "0.116 sec",
            "Error": false,
            "Type": "O",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB LOCAL AUTO",
            "JobsStatus": true,
            "Code": "local_outw_auto",
            "Name": "JOB LOCAL OUTWARD AUTO",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 0,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "local_outw_auto",
            "ProjectSlug": "job_local",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-22 10:00:03.411",
            "LastExecute": "2026-07-22 10:00:03.904",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.493 sec",
            "Error": true,
            "Type": "O",
            "Schedule": {
                "Type": "time_range",
                "Interval": 1800,
                "Times": [
                    "*"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB LOCAL AUTO",
            "JobsStatus": true,
            "Code": "local_inw_auto",
            "Name": "JOB LOCAL INWARD AUTO",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 600,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "local_inw_auto",
            "ProjectSlug": "job_local",
            "Crontab": "*/5 * * * *",
            "StartExecute": "2026-07-22 10:10:36.777",
            "LastExecute": "2026-07-22 10:10:37.026",
            "Status": "1",
            "MaxResponse": 200,
            "Duration": "0.249 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 600,
                "Times": [
                    "*"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB LOCAL IN",
            "JobsStatus": true,
            "Code": "getfile",
            "Name": "Get file",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "getfile",
            "ProjectSlug": "job_local_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:10.421",
            "LastExecute": "2026-07-22 10:17:10.516",
            "Status": "1",
            "MaxResponse": 100,
            "Duration": "0.095 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 10,
                "Times": [
                    "07..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB LOCAL IN",
            "JobsStatus": true,
            "Code": "extract",
            "Name": "Extract file",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "extract",
            "ProjectSlug": "job_local_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:32.954",
            "LastExecute": "2026-07-22 10:17:33.112",
            "Status": "1",
            "MaxResponse": 100,
            "Duration": "0.158 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 10,
                "Times": [
                    "07..18"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB LOCAL IN",
            "JobsStatus": true,
            "Code": "parse",
            "Name":
            "Parse trnxs",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "parse",
            "ProjectSlug": "job_local_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:32.974",
            "LastExecute": "2026-07-22 10:17:33.101",
            "Status": "1",
            "MaxResponse": 100,
            "Duration": "0.127 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 10,
                "Times": [
                    "07..18"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB MT103 IN",
            "JobsStatus": true,
            "Code": "getfile",
            "Name": "Get file",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "getfile",
            "ProjectSlug": "job_mt103_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:02.419",
            "LastExecute": "2026-07-22 10:17:17.663",
            "Status": "1",
            "MaxResponse": 100,
            "Duration": "15.244 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 60,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB MT103 IN",
            "JobsStatus": true,
            "Code": "parsetrnxs",
            "Name": "Parse trnxs",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": false,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "parsetrnxs",
            "ProjectSlug": "job_mt103_in",
            "Crontab": "*****",
            "StartExecute": "2026-01-23 16:25:25.513",
            "LastExecute": "2026-01-23 16:25:25.584",
            "Status": "1",
            "MaxResponse": 100,
            "Duration": "0.071 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 5,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB MT199 OUT",
            "JobsStatus": true,
            "Code": "pushtrnx",
            "Name": "Confirmation Trnxs (Daily)",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "pushtrnx",
            "ProjectSlug": "job_mt199_out",
            "Crontab": "0 0 20 ***",
            "StartExecute": "2026-07-21 22:30:00.536",
            "LastExecute": "2026-07-21 22:30:05.405",
            "Status": "1",
            "MaxResponse": 25200,
            "Duration": "4.869 sec",
            "Error": true,
            "Type": "o",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "22:30"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB MT199 OUT",
            "JobsStatus": true,
            "Code": "confirmtrnxinterval",
            "Name": "Confirmation Trnxs (Interval)",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "confirmtrnxinterval",
            "ProjectSlug": "job_mt199_out",
            "Crontab": "0 0 20 ***",
            "StartExecute": "2026-07-22 10:00:03.357",
            "LastExecute": "2026-07-22 10:00:08.241",
            "Status": "1",
            "MaxResponse": 25200,
            "Duration": "4.884 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 1800,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB MT910 IN",
            "JobsStatus": true,
            "Code": "getfile",
            "Name": "Get file",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "getfile",
            "ProjectSlug": "job_mt910_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:02.397",
            "LastExecute": "2026-07-22 10:17:02.560",
            "Status": "1",
            "MaxResponse": 100,
            "Duration": "0.163 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 60,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB MT910 IN",
            "JobsStatus": true,
            "Code": "parsetrnxs910",
            "Name": "Parse 910 trnxs",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "parsetrnxs910",
            "ProjectSlug": "job_mt910_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:02.362",
            "LastExecute": "2026-07-22 10:17:02.456",
            "Status": "1",
            "MaxResponse": 100,
            "Duration": "0.094 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 60,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB MT940 OUT",
            "JobsStatus": true,
            "Code": "pushtrnx",
            "Name": "Push file",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 86400,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "pushtrnx",
            "ProjectSlug": "job_mt940_out",
            "Crontab": "00 09***",
            "StartExecute": "2026-07-22 09:00:02.639",
            "LastExecute": "2026-07-22 09:00:25.293",
            "Status": "1",
            "MaxResponse": 25200,
            "Duration": "22.654 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "specific_times",
                "Interval": 0,
                "Times": [
                    "09:00"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB MT940_950 IN",
            "JobsStatus": true,
            "Code": "getfile",
            "Name": "Get file",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "getfile",
            "ProjectSlug": "job_mt940_950_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:02.386",
            "LastExecute": "2026-07-22 10:17:02.552",
            "Status": "1",
            "MaxResponse": 100,
            "Duration": "0.166 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 60,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB MT940_950 IN",
            "JobsStatus": true,
            "Code": "parsetrnxs940",
            "Name": "Parse 940 trnxs",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "parsetrnxs940",
            "ProjectSlug": "job_mt940_950_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:02.489",
            "LastExecute": "2026-07-22 10:17:02.602",
            "Status": "1",
            "MaxResponse": 100,
            "Duration": "0.113 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 60,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB MT940_950 IN",
            "JobsStatus": true,
            "Code": "parsetrnxs950",
            "Name": "Parse 950 trnxs",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "parsetrnxs950",
            "ProjectSlug": "job_mt940_950_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:02.443",
            "LastExecute": "2026-07-22 10:17:02.543",
            "Status": "1",
            "MaxResponse": 2000,
            "Duration": "0.1 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 60,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB MT940_950 IN",
            "JobsStatus": true,
            "Code": "parsetrnxs950_round1",
            "Name": "Parse 950 trnxs",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder":


"parsetrnxs950_round1",
            "ProjectSlug": "job_mt940_950_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:02.349",
            "LastExecute": "2026-07-22 10:17:02.442",
            "Status": "1",
            "MaxResponse": 2000,
            "Duration": "0.093 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 60,
                "Times": [
                    "08..10",
                    "11..13",
                    "14..17"
                ],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB MX IN",
            "JobsStatus": true,
            "Code": "parsetrnxs",
            "Name": "Parse trnxs",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "parsetrnxs",
            "ProjectSlug": "job_mx_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:24.860",
            "LastExecute": "2026-07-22 10:17:25.040",
            "Status": "1",
            "MaxResponse": 50,
            "Duration": "0.18 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "interval",
                "Interval": 60,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        },
        {
            "ProjectName": "JOB MX IN",
            "JobsStatus": true,
            "Code": "getfile",
            "Name": "Get file",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 60,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "getfile",
            "ProjectSlug": "job_mx_in",
            "Crontab": "*****",
            "StartExecute": "2026-07-22 10:17:02.450",
            "LastExecute": "2026-07-22 10:17:02.644",
            "Status": "1",
            "MaxResponse": 50,
            "Duration": "0.194 sec",
            "Error": false,
            "Type": "o",
            "Schedule": {
                "Type": "time_range",
                "Interval": 60,
                "Times": [
                    "08..19"
                ],
                "Days": [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri"
                ]
            }
        },
        {
            "ProjectName": "JOB PAYROLL ENTRY COLLECT",
            "JobsStatus": true,
            "Code": "payroll_entry_collect_1",
            "Name": "PRCO ENTRY COLLECT #1",
            "Description": null,
            "Note": null,
            "Hidden": false,
            "Interval": 10,
            "IsRunning": true,
            "FileCount": 0,
            "IntervalCheck": false,
            "LogFolder": "payroll_entry_collect_1",
            "ProjectSlug": "job_payroll_entry_collect",
            "Crontab": "* * * * *",
            "StartExecute": "2026-07-16 10:44:35.718",
            "LastExecute": "2026-07-16 10:44:35.761",
            "Status": "0",
            "MaxResponse": 200,
            "Duration": "0.043 sec",
            "Error": false,
            "Type": "S",
            "Schedule": {
                "Type": "interval",
                "Interval": 10,
                "Times": [],
                "Days": [
                    "*"
                ]
            }
        }
]})
    return this._coreService.postV2(url, LINUX_JOB_LISTS_ENDPOINT, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchLinuxViewlog(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_VIEW_DETAIL_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchLinuxPreModify(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_PREMODIFY_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchLinuxServer() {
    return this._coreService.postV2(EMPTY_STRING, LINUX_SERVERS_ENDPOINT, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  getLinuxHostServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, LINUX_HOST_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  enableLinuxJobStatus(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_ENABLE_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  disableLinuxJobStatus(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_DISABLE_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  updateLinuxJobStatus(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_UPDATE_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  addLinuxServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, LINUX_ADD_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  addLinuxJob(url: string, payload: any) {
    return this._coreService.postV2(url, LINUX_ADD_NEW_JOB_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  updateLinuxServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, LINUX_UPDATE_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  refreshLinuxJob(url: string) {
    return this._coreService.postV2(url, LINUX_REFRESH_JOB, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  deleteLinuxServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, LINUX_DELETE_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchRestApiLists(url: string): Observable<any> {
    return this._coreService.postV2(url, REST_API_LISTS_ENDPOINT, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchRestApiViewlog(url: string, payload: any) {
    return this._coreService.postV2(url, REST_API_VIEW_DETAIL_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  fetchRestApiServers() {
    return this._coreService.postV2(EMPTY_STRING, REST_API_SERVERS_ENDPOINT, {})
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  getRestApiHostServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, REST_API_HOST_ENDPOINT, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  addRestApiServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, REST_API_ADD_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  updateRestApiServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, REST_API_UPDATE_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  deleteRestApiServer(payload: any) {
    return this._coreService.postV2(EMPTY_STRING, REST_API_DELETE_SERVER, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  enableIntercheck(url: any, payload: any) {
    return this._coreService.postV2(url, LINUX_INTERVAL_CHECK_ENABLE, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  disableIntervalCheck(url: any, payload: any) {
    return this._coreService.postV2(url, LINUX_INTERVAL_CHECK_DISABLE, payload)
      .pipe(mergeMap(this._afterGetDataSuccess.bind(this)));
  }

  private _afterGetDataSuccess(res: any): Observable<any> {
    const response = toCamelCaseHash(res);

    if (!isEmpty(response.data) && !isArray(response.data)) {
      return of(response);
    }

    !isEmpty(response.data) && (response.data = maps(response.data, toCamelCaseHash));
    
    return of(flatMap(response.data, (dat) => this._getExtractData(dat)));
  }

  private _getExtractData(data: any) {
    if (isEmpty(data.services)) {
      return data;
    }

    return flatMap(data.services, (ser) => {
      if (isEmpty(ser.Endpoints)) {
        return [];
      }

      return flatMap(ser.Endpoints, (end) => ({ ...data, serviceName: ser.ServiceName, endPoint: end.EndpointName, lastRequestTime: end.LastRequestTime, endpointSlug: end.EndpointSlug, maxResponse: end.MaxResponse, totalLogs: end.TotalLogs }));
    });
  }

  private _getOverlayConfig(data: any): IAbmntOverlayConfig {
    return {
      data,
      disableClose: true,
      backdropClass: 'cdk-overlay-dark-backdrop'
    };
  }
}

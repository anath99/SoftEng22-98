import argparse
import requests
import json
import csv
from io import StringIO

parser = argparse.ArgumentParser(description='Process a string.')
parser.add_argument('string', type=str, help='a string to process')
parser.add_argument('--format', dest='format', type=str, required=True, choices=['json', 'csv'], help='format of the output')
parser.add_argument('--questionnaire_id', dest='questionnaire_id', type=str, required=False, help='questionnaire id')
parser.add_argument('--question_id', dest='question_id', type=str, required=False, help='question id')
parser.add_argument('--session_id', dest='session_id', type=str, required=False, help='session')
parser.add_argument('--option_id', dest='option_id', type=str, required=False, help='option id')
parser.add_argument('--source', dest='source', type=str, required=False, help='source file')
args = parser.parse_args()

if args.string == 'healthcheck':
    response = requests.get('http://localhost:9103/intelliq_api/admin/healthcheck')
    response_json = response.json()
    if args.format == 'json':
        print(json.dumps(response_json, indent=4))
    elif args.format == 'csv':
        output = StringIO()
        writer = csv.writer(output)
        writer.writerows(response_json.items())
        print(output.getvalue().strip())
elif args.string == 'questionnaire':
    if not args.questionnaire_id:
        parser.error('--questionnaire_id is required')
    url = 'http://localhost:9103/intelliq_api/questionnaire/{}'.format(args.questionnaire_id)
    response = requests.get(url)
    response_json = response.json()
    if args.format == 'json':
        print(json.dumps(response_json, indent=4, ensure_ascii=False))
    elif args.format == 'csv':
        output = StringIO()
        writer = csv.writer(output)
        writer.writerows(response_json[0].items())
        print(output.getvalue().strip())
elif args.string == 'questionnaire_upd':
    if not args.source:
        parser.error('--source is required')
    url = 'http://localhost:9103/intelliq_api/admin/questionnaire_ins/{}'.format(args.source)
    response = requests.post(url)
    response_json = response.json()
    if args.format == 'json':
        print(json.dumps(response_json, indent=4, ensure_ascii=False))
    elif args.format == 'csv':
        output = StringIO()
        writer = csv.writer(output)
        writer.writerows(response_json.items())
        print(output.getvalue().strip())           
elif args.string == 'resetall':
    response = requests.post('http://localhost:9103/intelliq_api/admin/resetall')
    response_json = response.json()
    if args.format == 'json':
        print(json.dumps(response_json, indent=4))
    elif args.format == 'csv':
        output = StringIO()
        writer = csv.writer(output)
        writer.writerows(response_json.items())
        print(output.getvalue().strip())
elif args.string == 'resetq':
    if not args.questionnaire_id:
        parser.error('--questionnaire_id is required')
    url = 'http://localhost:9103/intelliq_api/admin/resetq/{}'.format(args.questionnaire_id)
    response = requests.post(url)
    response_json = response.json()
    if args.format == 'json':
        print(json.dumps(response_json, indent=4))
    elif args.format == 'csv':
        output = StringIO()
        writer = csv.writer(output)
        writer.writerows(response_json.items())
        print(output.getvalue().strip())
elif args.string == 'question':
    if not args.questionnaire_id:
        parser.error('--questionnaire_id is required')
    if not args.question_id:
        parser.error('--question_id is required')
    url = 'http://localhost:9103/intelliq_api/question/{}/{}'.format(args.questionnaire_id, args.question_id)
    response = requests.get(url)
    response_json = response.json()
    if args.format == 'json':
        print(json.dumps(response_json, indent=4))
    elif args.format == 'csv':
        output = StringIO()
        writer = csv.writer(output)
        writer.writerows(response_json.items())
        print(output.getvalue().strip())
elif args.string == 'doanswer':
    if not args.questionnaire_id:
        parser.error('--questionnaire_id is required')
    if not args.question_id:
        parser.error('--question_id is required')
    if not args.session_id:
        parser.error('--session_id is required')
    if not args.option_id:
        parser.error('--option_id is required')
    url = 'http://localhost:9103/intelliq_api/doanswer/{}/{}/{}/{}'.format(args.questionnaire_id, args.question_id, args.session_id, args.option_id)
    response = requests.post(url)
    response_json = response.json()
    print(json.dumps(response_json, indent=4))
elif args.string == 'getsessionanswers':
    if not args.questionnaire_id:
        parser.error('--questionnaire_id is required')
    if not args.session_id:
        parser.error('--session is required')
    url = 'http://localhost:9103/intelliq_api/getsessionanswers/{}/{}'.format(args.questionnaire_id, args.session_id)
    response = requests.get(url)
    response_json = response.json()
    if args.format == 'json':
        print(json.dumps(response_json, indent=4))
    elif args.format == 'csv':
        output = StringIO()
        writer = csv.writer(output)
        writer.writerows(response_json.items())
        print(output.getvalue().strip())
elif args.string == 'getquestionanswers':
    if not args.questionnaire_id:
        parser.error('--questionnaire_id is required')    
    if not args.question_id:
        parser.error('--question_id is required')
    url = 'http://localhost:9103/intelliq_api/getquestionanswers/{}/{}'.format(args.questionnaire_id, args.question_id)
    response = requests.get(url)
    response_json = response.json()
    if args.format == 'json':
        print(json.dumps(response_json, indent=4))
    elif args.format == 'csv':
        output = StringIO()
        writer = csv.writer(output)
        writer.writerows(response_json.items())
        print(output.getvalue().strip())   
else:
    print("Error: Invalid string")

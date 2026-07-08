from django.http import JsonResponse
from .db import participants_collection
from django.views.decorators.csrf import csrf_exempt
import json


def get_participants(request):

    participants=[]

    for participant in participants_collection.find():

        participant["_id"]=str(participant["_id"])

        participants.append(participant)

    return JsonResponse(participants,safe=False)


@csrf_exempt
def add_participant(request):

    if request.method=="POST":

        data=json.loads(request.body)

        participants_collection.insert_one(data)

        return JsonResponse({

            "message":"Participant Registered Successfully"

        })


@csrf_exempt
def update_participant(request,participant_id):

    if request.method=="PUT":

        data=json.loads(request.body)

        participants_collection.update_one(

            {"participant_id":int(participant_id)},

            {"$set":data}

        )

        return JsonResponse({

            "message":"Participant Updated Successfully"

        })


@csrf_exempt
def delete_participant(request,participant_id):

    if request.method=="DELETE":

        participants_collection.delete_one(

            {"participant_id":int(participant_id)}

        )

        return JsonResponse({

            "message":"Participant Deleted Successfully"

        })
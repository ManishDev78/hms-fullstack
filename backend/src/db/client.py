from pymongo import MongoClient
from src.core import settings

client= MongoClient(settings.MONGO_URI)
DB=client.get_database("ETHRA_DB")



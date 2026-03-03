from src.db.collection import Employee_Attenance_Collection,Employee_Collection

def get_dashboard_data ():

    allEmployee=Employee_Collection.count_documents({})
    allPresent=Employee_Attenance_Collection.count_documents({"status":"PRESENT"})
    allAbsent=Employee_Attenance_Collection.count_documents({"status":"ABSENT"})

    return {
        "employee":allEmployee,
        "presents":allPresent,
        "absents":allAbsent

    }


import request.request as req

def add_critique(data):
    print(data, flush=True)
    if (not "attraction_id" in data or data["attraction_id"] is None):
        return False
    
    if (not "texte" in data or data["texte"] == ""):
        return False

    if (not "note" in data or data["note"] is None):
        return False

    if (data["note"] < 1 or data["note"] > 5):
        return False

    nom = data.get("nom", None)
    prenom = data.get("prenom", None)

    requete = "INSERT INTO critique (attraction_id, texte, note, nom, prenom) VALUES (?, ?, ?, ?, ?);"
    id = req.insert_in_db(requete, (data["attraction_id"], data["texte"], data["note"], nom, prenom))

    return id

def get_all_critique(attraction_id=None):
    if attraction_id:
        json = req.select_from_db("SELECT * FROM critique WHERE attraction_id = ? ORDER BY date_creation DESC", (attraction_id,))
    else:
        json = req.select_from_db("SELECT * FROM critique ORDER BY date_creation DESC")
    
    return json

def get_critique(id):
    if (not id):
        return False

    json = req.select_from_db("SELECT * FROM critique WHERE critique_id = ?", (id,))

    if len(json) > 0:
        return json[0]
    else:
        return []

def delete_critique(id):
    if (not id):
        return False

    req.delete_from_db("DELETE FROM critique WHERE critique_id = ?", (id,))

    return True

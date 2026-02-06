import request.request as req

def add_critique(data):
    if (not "texte" in data or data["texte"] == ""):
        return False
    
    if (not "note" in data or data["note"] is None):
        return False

    nom = data.get("nom") if "nom" in data and data["nom"] else None
    prenom = data.get("prenom") if "prenom" in data and data["prenom"] else None

    requete = "INSERT INTO critique (texte, note, nom, prenom) VALUES (?, ?, ?, ?);"
    id = req.insert_in_db(requete, (data["texte"], data["note"], nom, prenom))

    return id

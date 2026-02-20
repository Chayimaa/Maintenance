import mariadb
import sys

try:
    conn = mariadb.connect(
        user="mysqlusr",
        password="mysqlpwd",
        host="database",
        port=3306,
        database="parc"
    )
    cur = conn.cursor()
    
    # Supprimer la table si elle existe (en supprimant d'abord les contraintes FK)
    try:
        cur.execute("SET FOREIGN_KEY_CHECKS = 0;")
        cur.execute("DROP TABLE IF EXISTS critique;")
        cur.execute("SET FOREIGN_KEY_CHECKS = 1;")
    except:
        pass
    
    # Créer la table critique
    create_table = """
    CREATE TABLE critique (
        critique_id int auto_increment,
        primary key(critique_id),
        attraction_id int not null,
        foreign key (attraction_id) references attraction(attraction_id) on delete cascade,
        texte text not null,
        note int not null,
        check (note >= 1 and note <= 5),
        nom varchar(255),
        prenom varchar(255),
        date_creation datetime default current_timestamp
    );
    """
    
    cur.execute(create_table)
    conn.commit()
    print("Table 'critique' créée avec succès!", flush=True)
    conn.close()

except mariadb.Error as e:
    print(f"Erreur lors de la création de la table: {e}", flush=True)
    sys.exit(1)

export interface CritiqueInterface {
    critique_id?: number | null,
    attraction_id: number,
    texte: string,
    note: number,
    nom?: string | null,
    prenom?: string | null,
    date_creation?: string
}

import { TypeRessource } from "./TypeRessource";

export interface Ressource{
    id :number ; 
    nom :string ; 
    description :string ; 
    url :string ; 
    prix :number ; 
    typeRessource : TypeRessource; 
}
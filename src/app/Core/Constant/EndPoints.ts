const api = "http://localhost:8080/edulearn/api"

const userapi = `${api}/user`; 
const repetitionapi = `${api}/repetition`; 
const marketplaceapi = `${api}/marketplace`; 
const generalapi = `${api}/general`; 



export const edulearnPlatform = {
    Enseignant :{
        all : `${userapi}/enseignant/all`,
        allBySection : `${userapi}/enseignant/all/bysection/`,
        allByStatus : `${userapi}/enseignant/all/bystatus/`,
        allByProfil : `${userapi}/enseignant/all/byProfil/`,
        count : `${userapi}/enseignant/count/`, 
        create : `${userapi}/enseignant/create`,
        findById : `${userapi}/enseignant/findById/`,
        changestatus : `${userapi}/status/`,
    }, 
    Parent :{
        all : `${userapi}/parent/all`,
        create : `${userapi}/parent/create`,
    }, 
    OffreRepetition :{
        all : `${repetitionapi}/offre/all`,
        findById : `${repetitionapi}/offre/findById/`,
        create : `${repetitionapi}/offre/create`,
        update : `${repetitionapi}/offre/create`,
        delete : `${repetitionapi}/offre/delete/`,
        findByParent : `${repetitionapi}/offre/all/byparent/`,
    }, 
    
    MarketPlace :{
        all : `${marketplaceapi}/all`,
        create : `${marketplaceapi}/create`,
        allType : `${marketplaceapi}/typeRessource/all`,
    }, 
    
    General :{
        Section :{
            all : `${generalapi}/section/all`,
            create : `${generalapi}/section/create`,
            update : `${generalapi}/section/update`,
            delete : `${generalapi}/section/delete/`,
        },

        ProfilEnseignant :{
            all : `${generalapi}/profil-enseignant/all`,
            create : `${generalapi}/profil-enseignant/create`,
            delete : `${generalapi}/profil-enseignant/delete/`,
        }, 

        StatusEnseignant :{
            all : `${generalapi}/status-enseignant/all`,
            create : `${generalapi}/status-enseignant/create`,
            delete : `${generalapi}/status-enseignant/delete/`,
        },
        Diplome :{
            all : `${generalapi}/diplome/all`,
            create : `${generalapi}/diplome/create`,
            delete : `${generalapi}/diplome/delete/`,
        },

    }

}
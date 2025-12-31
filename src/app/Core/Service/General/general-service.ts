import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Section } from '../../Model/Academie/Section';
import { ServerResponse } from 'http';
import { StatusEnseignant } from '../../Model/Utilisateur/Enseignant/StatusEnseignant';
import { Diplome } from '../../Model/Utilisateur/Enseignant/Diplome';
import { edulearnPlatform } from '../../Constant/EndPoints';
import { ProfilEnseignant } from '../../Model/Utilisateur/Enseignant/ProfilEnseignant';

@Injectable({
  providedIn: 'root',
})
export class GeneralService {

  constructor(private http :HttpClient) { }

  //Section
  findAllSections():Observable<Section[]> {
    return this.http.get<Section[]>(edulearnPlatform.General.Section.all);
  }

  createSection(request:any):Observable<ServerResponse>{
    return this.http.post<ServerResponse>(edulearnPlatform.General.Section.create, request);
  }

  updateSection(request:any):Observable<ServerResponse>{
    return this.http.put<ServerResponse>(edulearnPlatform.General.Section.update, request);
  }

  deleteSection(idSection:number):Observable<ServerResponse>{ 
    return this.http.delete<ServerResponse>(edulearnPlatform.General.Section.delete + idSection);
  }

  //Profil Enseignant
  findAllProfilEnseignants():Observable<ProfilEnseignant[]> {
    return this.http.get<ProfilEnseignant[]>(edulearnPlatform.General.ProfilEnseignant.all); 
  }

  createProfilEnseignant(request:any):Observable<ServerResponse>{
    return this.http.post<ServerResponse>(edulearnPlatform.General.ProfilEnseignant.create, request);
  }

  deleteProfilEnseignant(idProfilEnseignant:number):Observable<ServerResponse>{
    return this.http.delete<ServerResponse>(edulearnPlatform.General.ProfilEnseignant.delete + idProfilEnseignant);
  }

  //Status Enseignant
  findAllStatusEnseignants():Observable<StatusEnseignant[]> {
    return this.http.get<StatusEnseignant[]>(edulearnPlatform.General.StatusEnseignant.all); 
  }

  createStatusEnseignant(request:any):Observable<ServerResponse>{
    return this.http.post<ServerResponse>(edulearnPlatform.General.StatusEnseignant.create, request);
  }
  deleteStatusEnseignant(idStatusEnseignant:number):Observable<ServerResponse>{
    return this.http.delete<ServerResponse>(edulearnPlatform.General.StatusEnseignant.delete + idStatusEnseignant);
  }

  //Profil Enseignant 
  findAllDiplomes():Observable<Diplome[]> {
    return this.http.get<any[]>(edulearnPlatform.General.Diplome.all); 
  }

  createDiplome(request:any):Observable<ServerResponse>{
    return this.http.post<ServerResponse>(edulearnPlatform.General.Diplome.create, request);
  }

  deleteDiplome(idDiplome:number):Observable<ServerResponse>{
    return this.http.delete<ServerResponse>(edulearnPlatform.General.Diplome.delete + idDiplome);
  }

  
}

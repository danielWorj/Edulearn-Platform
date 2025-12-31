import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Enseignant } from '../../Model/Utilisateur/Enseignant/Enseignant';
import { ResponseServer } from '../../Model/Server/ResponseServer';
import { edulearnPlatform } from '../../Constant/EndPoints';

@Injectable({
  providedIn: 'root',
})
export class UtilisateurService {
  constructor(private http :HttpClient){}

  //Enseignant related methods
  findAllEnseignants():Observable<Enseignant[]> {
    return this.http.get<Enseignant[]>(edulearnPlatform.Enseignant.all);
  }

  findAllEnseignantsBySection(idSection: number):Observable<Enseignant[]> {
    return this.http.get<Enseignant[]>(`${edulearnPlatform.Enseignant.allBySection}${idSection}`);
  }

  findAllEnseignantsByStatus(status: string):Observable<Enseignant[]> {
    return this.http.get<Enseignant[]>(`${edulearnPlatform.Enseignant.allByStatus}${status}`);
  }

  findAllEnseignantsByProfil(idProfil: number):Observable<Enseignant[]> {
    return this.http.get<Enseignant[]>(`${edulearnPlatform.Enseignant.allByProfil}${idProfil}`);
  }
  countEnseignants():Observable<number> {
    return this.http.get<number>(edulearnPlatform.Enseignant.count);
  }

  createEnseignant(request: any): Observable<number> {
    return this.http.post<number>(edulearnPlatform.Enseignant.create, request);
  }

  findEnseignantById(id: number): Observable<Enseignant> {
    return this.http.get<Enseignant>(`${edulearnPlatform.Enseignant.findById}${id}`);
  }

  changeStatusEnseignant(id: number, status: string): Observable<ResponseServer> {
    return this.http.put<ResponseServer>(`${edulearnPlatform.Enseignant.changestatus}${id}`, { status });
  }


  //Parent related methods
  createParent(request:any): Observable<number> {
    return this.http.post<number>(`${edulearnPlatform.Parent.create}`, request);
  }
}

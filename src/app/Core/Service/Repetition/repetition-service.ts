import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OffreRepetition } from '../../Model/Repetition/OffreRepetition';
import { ResponseServer } from '../../Model/Server/ResponseServer';
import { edulearnPlatform } from '../../Constant/EndPoints';

@Injectable({
  providedIn: 'root',
})
export class RepetitionService {
  constructor(private http:HttpClient) {}

  //Offre Repetition

  findAllOffreRepetition():Observable<OffreRepetition[]> {
    return this.http.get<OffreRepetition[]>(edulearnPlatform.OffreRepetition.all);
  }

  createOffreRepetition(request: any): Observable<ResponseServer> {
    return this.http.post<ResponseServer>(edulearnPlatform.OffreRepetition.create, request);
  }
  updateOffreRepetition(request: any): Observable<ResponseServer> {
    return this.http.put<ResponseServer>(edulearnPlatform.OffreRepetition.update, request);
  }
  deleteOffreRepetition(id: number): Observable<ResponseServer> {
    return this.http.delete<ResponseServer>(edulearnPlatform.OffreRepetition.delete + id);
  }

  findOffreRepetitionById(id: number): Observable<OffreRepetition> {
    return this.http.get<OffreRepetition>(edulearnPlatform.OffreRepetition.findById + id);
  }

  findOffreRepetitionByParentId(parentId: number): Observable<OffreRepetition[]> {
    return this.http.get<OffreRepetition[]>(edulearnPlatform.OffreRepetition.findByParent + parentId);
  }
}

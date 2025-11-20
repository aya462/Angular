import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Lunettes{
  reference: string ;
  modele: string ;
  prix: number ;
}
@Injectable({
  providedIn: 'root',
})
export class SLunette {
private url = "http://localhost/ListeL.php";


  constructor (private http: HttpClient ){

  }
  getLunettes():Observable<Lunettes[]>{
    return this.http.get<Lunettes[]>(this.url);
  }
}

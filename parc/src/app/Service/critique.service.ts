import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DataService } from './data.service';
import { CritiqueInterface } from '../Interface/critique.interface';
import { MessageInterface } from '../Interface/message.interface';

@Injectable({
  providedIn: 'root',
})
export class CritiqueService {

  constructor(private dataService: DataService) {
  }

  public getAllCritique(attractionId?: number): Observable<CritiqueInterface[]> {
    let url = "https://api/critique";
    if (attractionId) {
      url += `?attraction_id=${attractionId}`;
    }
    const data = this.dataService.getData(url);
    return data as Observable<CritiqueInterface[]>;
  }

  public postCritique(critique: CritiqueInterface): Observable<MessageInterface> {
    const url = "https://api/critique";
    const data = this.dataService.postData(url, critique);
    return data as Observable<MessageInterface>;
  }
}

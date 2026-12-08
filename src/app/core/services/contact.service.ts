import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import {
  ContactRequest,
  ContactResponse,
} from '../../features/landing/models/contact-request.interface';

/**
 * TEMPORARY MOCK — the contact endpoint is not defined by the backend team yet.
 * Nothing is sent anywhere; the response is flagged `mock: true` and the UI says so.
 *
 * TODO (backend integration): inject HttpClient and post to the documented endpoint, e.g.
 *   private readonly httpClient = inject(HttpClient);
 *   return this.httpClient.post<ContactResponse>(environment.baseUrl + '/<endpoint>', request);
 */
@Injectable({
  providedIn: 'root',
})
export class ContactService {
  sendMessage(request: ContactRequest): Observable<ContactResponse> {
    void request;
    return of<ContactResponse>({ mock: true }).pipe(delay(800));
  }
}

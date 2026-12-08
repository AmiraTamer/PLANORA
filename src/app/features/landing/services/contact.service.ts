import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { ContactRequest, ContactResponse } from '../models/contact-request.model';

/**
 * TEMPORARY MOCK — the contact endpoint is not defined by the backend team yet.
 * Nothing is sent anywhere; the response is flagged `mock: true` and the UI says so.
 *
 * TODO (backend integration): inject HttpClient and post to the documented endpoint, e.g.
 *   return this.http.post<ContactResponse>('<endpoint from API docs>', request);
 * The base URL comes from `environment.apiBaseUrl` via the API interceptor.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  send(request: ContactRequest): Observable<ContactResponse> {
    void request;
    return of<ContactResponse>({ mock: true }).pipe(delay(800));
  }
}

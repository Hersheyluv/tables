import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor() { }
  error(message: any): void {
    console.error( 'Error:', message);
  }
}

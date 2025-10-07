import { Injectable } from '@angular/core';
import { LoginService } from './logging.service';

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService {

  constructor(private logger: LoginService) { }
  handleError(error: any): void {
    this.logger.error(`An error occurred: ${error}`);
    alert('An unexpected error occurred. Please try again later.');
}
}
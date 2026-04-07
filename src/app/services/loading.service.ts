import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { EventEmitter } from 'stream';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {

  private loadingState: Subject<boolean> = new Subject<boolean>();

  constructor() { }
  
  public set setLoading(state: boolean) {
    this.loadingState.next(state);
  }

  public get loading() {
    return this.loadingState;
  }
}

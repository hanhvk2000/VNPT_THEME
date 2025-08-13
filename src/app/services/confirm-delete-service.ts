import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConfirmDeleteService {
  private confirmSubject = new Subject<{ message: string, resolve: (result: boolean) => void }>();
  confirmRequest$ = this.confirmSubject.asObservable();

  confirm(message: string = 'Bạn có chắc chắn muốn xóa?'): Promise<boolean> {
    return new Promise(resolve => {
      this.confirmSubject.next({ message, resolve });
    });
  }
}

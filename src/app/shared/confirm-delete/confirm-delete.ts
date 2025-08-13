import { Component } from '@angular/core';
import { ConfirmDeleteService } from '../../services/confirm-delete-service';

@Component({
  selector: 'app-confirm-delete',
  standalone: false,
  templateUrl: './confirm-delete.html',
  styleUrl: './confirm-delete.css'
})
export class ConfirmDelete {
isOpen = false;
  message = '';
  private resolver!: (result: boolean) => void;

  constructor(private confirmService: ConfirmDeleteService) {}

  ngOnInit(): void {
    this.confirmService.confirmRequest$.subscribe(({ message, resolve }) => {
      this.message = message;
      this.isOpen = true;
      this.resolver = resolve;
    });
  }

  confirm() {
    this.isOpen = false;
    this.resolver(true);
  }

  cancel() {
    this.isOpen = false;
    this.resolver(false);
  }
}

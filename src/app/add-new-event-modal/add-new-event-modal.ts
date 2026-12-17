import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-new-event-modal',
  imports: [FormsModule],
  templateUrl: './add-new-event-modal.html',
  styleUrl: './add-new-event-modal.css',
})

export class AddNewEventModal {
  @Input() isOpen = false;

  @Output() closeModal = new EventEmitter<void>();
  eventName: any;

  onCloseModal() {
    this.closeModal.emit();
  }

  onSubmit(formData: any) {
    console.log('Captured Data:', formData);
  }
}

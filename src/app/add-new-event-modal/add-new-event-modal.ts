import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-add-new-event-modal',
  imports: [],
  templateUrl: './add-new-event-modal.html',
  styleUrl: './add-new-event-modal.css',
})

export class AddNewEventModal {
  @Input() isOpen = false;

  @Output() closeModal = new EventEmitter<void>();

  onCloseModal() {
    this.closeModal.emit();
  }
}

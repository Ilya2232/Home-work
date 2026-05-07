export class Modal {
  constructor(modalId, buttonId, shouldCloseOnOverlay) {
    this.modal = document.getElementById(modalId);
    this.overlay = document.getElementById('overlay');
    this.shouldCloseOnOverlay = shouldCloseOnOverlay;
    this.#initOpen(buttonId);
  }

  #handleCloseClick = () => {
    this.close();
  }

  #handleOverlayClick = () => {
    if (this.shouldCloseOnOverlay && this.isOpen()) {
      this.close();
    }
  }

  open() {
    this.modal.classList.add('modal-showed');
    this.overlay.classList.add('overlay-showed');
    this.#addEventListeners();
  }

  close() {
    this.modal.classList.remove('modal-showed');
    this.overlay.classList.remove('overlay-showed');
    this.#removeEventListeners();
  }

  isOpen() {
    return this.modal.classList.contains('modal-showed');
  }

  #addEventListeners() {
    const closeButton = this.modal.querySelector('.modal-close-button');
    closeButton.addEventListener('click', this.#handleCloseClick);
    this.overlay.addEventListener('click', this.#handleOverlayClick);
  }

  #removeEventListeners() {
    const closeButton = this.modal.querySelector('.modal-close-button');
    closeButton.removeEventListener('click', this.#handleCloseClick);
    this.overlay.removeEventListener('click', this.#handleOverlayClick);
  }

  #initOpen(buttonId) {
    const button = document.getElementById(buttonId);
    button.addEventListener('click', () => {
      this.open();
    });
  }

}
import { byId } from './dom';

export function setUpAbout(): void {
  const dialog = byId<HTMLDialogElement>('about');

  byId('about-open').addEventListener('click', () => dialog.showModal());
  byId('about-close').addEventListener('click', () => dialog.close());

  // The note fills the dialog, so a click on the dialog itself is the backdrop.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

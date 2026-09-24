import { CanDeactivateFn } from '@angular/router';
import { PurchaseRequisitionFormComponent } from './purchase-requisition-form.component';


export const unsavedChangesGuard: CanDeactivateFn<PurchaseRequisitionFormComponent> = (component) => {
  if (component.solicitudForm.dirty && !component.guardadoExitoso) {
    return confirm('Tienes cambios sin guardar. ¿Deseas salir de todas formas?');
  }
  return true;
};
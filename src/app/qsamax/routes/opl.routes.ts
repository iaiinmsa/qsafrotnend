import { Routes } from '@angular/router';
import { AccruedVacationComponent  } from '../vacation-request/accruedvacation/accrued-vacation.component';
import { AllPruchaseRequisitionComponent } from '../OPL/purchase-requisition/reports/all-pruchase-requisition/all-pruchase-requisition.component';


export const OPL_ROUTES: Routes = [
    { path: 'rpttodassolicitudes', component: AllPruchaseRequisitionComponent },

];

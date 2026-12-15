import { Routes } from '@angular/router';
import { AccruedVacationComponent  } from '../vacation-request/accruedvacation/accrued-vacation.component';
import { IndirectCostsComponent } from '../apr/budget/indirectcost/indirect-costs.component';
import { TmpArtaccountComponent } from '../apr/budget/tmp_art_account/tmp_art_account.component';
import { TmpItemBudgetComponent } from '../apr/budget/itembudget/tmp_item_budget.component';
import { ExonerateComponent } from '../apr/budget/exonerate/exonerate.component';
import { ClockinsReportComponent } from '../clockins/clockins-report.component';



export const GTH_ROUTES: Routes = [
    { path: 'accruedvacation', component: AccruedVacationComponent },
      { path: 'costosindirectos', component: IndirectCostsComponent }, // Asegúrate de importar IndirectCostsComponent
      { path: 'tmpartaccount', component: TmpArtaccountComponent }, // Asegúrate de importar TmpArtAccountComponent
      { path: 'tmpitembudget', component: TmpItemBudgetComponent }, // Asegúrate de importar TmpItemBudgetComponent
      { path: 'exonerate', component: ExonerateComponent }, // Asegúrate de importar ExonerateComponent
       { path: 'clockinsreport', component: ClockinsReportComponent }, // Asegúrate de importar ClockinsReportComponent

];




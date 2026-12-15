'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">daxa documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search">
    <input type="text" placeholder="Type to search">
    <button type="button"
        class="search-input-clear"
        aria-label="Clear search"
        data-search-input-clear>&times;</button>
</div>
` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="architecture.html" data-type="chapter-link">
                                        <span class="icon ion-ios-git-branch"></span>Architecture
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/MaterialModule.html" data-type="entity-link" >MaterialModule</a>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#components-links"' :
                            'data-bs-target="#xs-components-links"' }>
                            <span class="icon ion-md-cog"></span>
                            <span>Components</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="components-links"' : 'id="xs-components-links"' }>
                            <li class="link">
                                <a href="components/AboutComponent.html" data-type="entity-link" >AboutComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AccordionComponent.html" data-type="entity-link" >AccordionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AccordionExpandCollapseTogglesComponent.html" data-type="entity-link" >AccordionExpandCollapseTogglesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AccountSettingsComponent.html" data-type="entity-link" >AccountSettingsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AccruedVacationComponent.html" data-type="entity-link" >AccruedVacationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ActiveCoursesComponent.html" data-type="entity-link" >ActiveCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ActiveLeadsComponent.html" data-type="entity-link" >ActiveLeadsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ActiveProjectComponent.html" data-type="entity-link" >ActiveProjectComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ActiveProjectsComponent.html" data-type="entity-link" >ActiveProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ActiveStudentsComponent.html" data-type="entity-link" >ActiveStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ActiveUsersComponent.html" data-type="entity-link" >ActiveUsersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ActivityComponent.html" data-type="entity-link" >ActivityComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddingRemovingDataWuaabDatasourceComponent.html" data-type="entity-link" >AddingRemovingDataWuaabDatasourceComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AdditionalInformationComponent.html" data-type="entity-link" >AdditionalInformationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddNonConformityProductDialogComponent.html" data-type="entity-link" >AddNonConformityProductDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddObjectiveDialogComponent.html" data-type="entity-link" >AddObjectiveDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddObjectiveGoalDetailDialogComponent.html" data-type="entity-link" >AddObjectiveGoalDetailDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddUserComponent.html" data-type="entity-link" >AddUserComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AdvanceAccordionComponent.html" data-type="entity-link" >AdvanceAccordionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AdvanceComponent.html" data-type="entity-link" >AdvanceComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AdvancedElementsComponent.html" data-type="entity-link" >AdvancedElementsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AdvancedFormComponent.html" data-type="entity-link" >AdvancedFormComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AdvanceExpansionComponent.html" data-type="entity-link" >AdvanceExpansionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AgentInfoComponent.html" data-type="entity-link" >AgentInfoComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AlertsComponent.html" data-type="entity-link" >AlertsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AllCoursesComponent.html" data-type="entity-link" >AllCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AllCoursesComponent-1.html" data-type="entity-link" >AllCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AllProjectsComponent.html" data-type="entity-link" >AllProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AllProjectsComponent-1.html" data-type="entity-link" >AllProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AllProjectsComponent-2.html" data-type="entity-link" >AllProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AllPruchaseRequisitionComponent.html" data-type="entity-link" >AllPruchaseRequisitionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ApexchartsComponent.html" data-type="entity-link" >ApexchartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AppComponent.html" data-type="entity-link" >AppComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ApplicationsComponent.html" data-type="entity-link" >ApplicationsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AppsComponent.html" data-type="entity-link" >AppsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ArDataWuaObservableBasedDatasourceComponent.html" data-type="entity-link" >ArDataWuaObservableBasedDatasourceComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AreaChartsComponent.html" data-type="entity-link" >AreaChartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AssetsComponent.html" data-type="entity-link" >AssetsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AuthenticationComponent.html" data-type="entity-link" >AuthenticationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AutocompleteComponent.html" data-type="entity-link" >AutocompleteComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AutosizeSidenavComponent.html" data-type="entity-link" >AutosizeSidenavComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AvatarsComponent.html" data-type="entity-link" >AvatarsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AverageDailySalesComponent.html" data-type="entity-link" >AverageDailySalesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AverageEnrollmentRateComponent.html" data-type="entity-link" >AverageEnrollmentRateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AveResolutionTimeComponent.html" data-type="entity-link" >AveResolutionTimeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BadgesComponent.html" data-type="entity-link" >BadgesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicAccordionComponent.html" data-type="entity-link" >BasicAccordionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicAreaChartComponent.html" data-type="entity-link" >BasicAreaChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicBoxplotChartComponent.html" data-type="entity-link" >BasicBoxplotChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicBubbleChartComponent.html" data-type="entity-link" >BasicBubbleChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicCandlestickChartComponent.html" data-type="entity-link" >BasicCandlestickChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicColumnChartComponent.html" data-type="entity-link" >BasicColumnChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicComponent.html" data-type="entity-link" >BasicComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicDatepickerComponent.html" data-type="entity-link" >BasicDatepickerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicDialogComponent.html" data-type="entity-link" >BasicDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicDrawerComponent.html" data-type="entity-link" >BasicDrawerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicElementsComponent.html" data-type="entity-link" >BasicElementsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicExpansionComponent.html" data-type="entity-link" >BasicExpansionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicExpansionComponent-1.html" data-type="entity-link" >BasicExpansionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicFormComponent.html" data-type="entity-link" >BasicFormComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicGridListComponent.html" data-type="entity-link" >BasicGridListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicHeatmapChartComponent.html" data-type="entity-link" >BasicHeatmapChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicLineChartComponent.html" data-type="entity-link" >BasicLineChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicMenuComponent.html" data-type="entity-link" >BasicMenuComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicPieChartComponent.html" data-type="entity-link" >BasicPieChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicPolarChartComponent.html" data-type="entity-link" >BasicPolarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicRadarChartComponent.html" data-type="entity-link" >BasicRadarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicRadialbarChartComponent.html" data-type="entity-link" >BasicRadialbarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicRangeAreaChartComponent.html" data-type="entity-link" >BasicRangeAreaChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicScatterChartComponent.html" data-type="entity-link" >BasicScatterChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicSelectComponent.html" data-type="entity-link" >BasicSelectComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicSnackbarComponent.html" data-type="entity-link" >BasicSnackbarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicTableComponent.html" data-type="entity-link" >BasicTableComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicTableComponent-1.html" data-type="entity-link" >BasicTableComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicTimelineChartComponent.html" data-type="entity-link" >BasicTimelineChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicTreemapChartComponent.html" data-type="entity-link" >BasicTreemapChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BestSellerCoursesComponent.html" data-type="entity-link" >BestSellerCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BestSellerCoursesComponent-1.html" data-type="entity-link" >BestSellerCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BestSellerOfTheMonthComponent.html" data-type="entity-link" >BestSellerOfTheMonthComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BlankPageComponent.html" data-type="entity-link" >BlankPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BottomSheetComponent.html" data-type="entity-link" >BottomSheetComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BottomSheetOverviewExampleSheet.html" data-type="entity-link" >BottomSheetOverviewExampleSheet</a>
                            </li>
                            <li class="link">
                                <a href="components/BreadcrumbComponent.html" data-type="entity-link" >BreadcrumbComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BrushLineChartComponent.html" data-type="entity-link" >BrushLineChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ButtonsComponent.html" data-type="entity-link" >ButtonsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ButtonToggleComponent.html" data-type="entity-link" >ButtonToggleComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CalendarComponent.html" data-type="entity-link" >CalendarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CardsComponent.html" data-type="entity-link" >CardsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CarouselsComponent.html" data-type="entity-link" >CarouselsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CContactsComponent.html" data-type="entity-link" >CContactsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CCreateContactComponent.html" data-type="entity-link" >CCreateContactComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CCreateDealComponent.html" data-type="entity-link" >CCreateDealComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CCreateLeadComponent.html" data-type="entity-link" >CCreateLeadComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CCustomersComponent.html" data-type="entity-link" >CCustomersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CDealsComponent.html" data-type="entity-link" >CDealsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CEditContactComponent.html" data-type="entity-link" >CEditContactComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CEditLeadComponent.html" data-type="entity-link" >CEditLeadComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ChangePasswordComponent.html" data-type="entity-link" >ChangePasswordComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ChatComponent.html" data-type="entity-link" >ChatComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ChatProjectsUserComponent.html" data-type="entity-link" >ChatProjectsUserComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CheckboxComponent.html" data-type="entity-link" >CheckboxComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ChipsAutocompleteComponent.html" data-type="entity-link" >ChipsAutocompleteComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ChipsComponent.html" data-type="entity-link" >ChipsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ChipsDragDropComponent.html" data-type="entity-link" >ChipsDragDropComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ChipsWithFormControlComponent.html" data-type="entity-link" >ChipsWithFormControlComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ChipsWithInputComponent.html" data-type="entity-link" >ChipsWithInputComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CLeadsComponent.html" data-type="entity-link" >CLeadsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ClientPaymentStatusComponent.html" data-type="entity-link" >ClientPaymentStatusComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ClipboardComponent.html" data-type="entity-link" >ClipboardComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ClockinsReportComponent.html" data-type="entity-link" >ClockinsReportComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ColorPickerComponent.html" data-type="entity-link" >ColorPickerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ColumnChartsComponent.html" data-type="entity-link" >ColumnChartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ComingSoonPageComponent.html" data-type="entity-link" >ComingSoonPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ComplaintsComponent.html" data-type="entity-link" >ComplaintsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CompletedProjectsComponent.html" data-type="entity-link" >CompletedProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CompletionStatusComponent.html" data-type="entity-link" >CompletionStatusComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ComposeComponent.html" data-type="entity-link" >ComposeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ConfirmDialogComponent.html" data-type="entity-link" >ConfirmDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ConfirmEmailComponent.html" data-type="entity-link" >ConfirmEmailComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ConnectionsComponent.html" data-type="entity-link" >ConnectionsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ContactsComponent.html" data-type="entity-link" >ContactsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ConversionRateComponent.html" data-type="entity-link" >ConversionRateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CountryStatsComponent.html" data-type="entity-link" >CountryStatsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CountryStatsComponent-1.html" data-type="entity-link" >CountryStatsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CourseContentComponent.html" data-type="entity-link" >CourseContentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CourseInstructorComponent.html" data-type="entity-link" >CourseInstructorComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CourseRatingsComponent.html" data-type="entity-link" >CourseRatingsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CourseSalesComponent.html" data-type="entity-link" >CourseSalesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CoursesCategoriesComponent.html" data-type="entity-link" >CoursesCategoriesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CoursesCategoriesComponent-1.html" data-type="entity-link" >CoursesCategoriesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CoursesComponent.html" data-type="entity-link" >CoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CoursesComponent-1.html" data-type="entity-link" >CoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CourseVideosComponent.html" data-type="entity-link" >CourseVideosComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CreateAnEventComponent.html" data-type="entity-link" >CreateAnEventComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CrmComponent.html" data-type="entity-link" >CrmComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CrmPageComponent.html" data-type="entity-link" >CrmPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CustomAngleCircleRadialbarChartComponent.html" data-type="entity-link" >CustomAngleCircleRadialbarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CustomErrorstatematcherComponent.html" data-type="entity-link" >CustomErrorstatematcherComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CustomerSatisfactionComponent.html" data-type="entity-link" >CustomerSatisfactionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CustomizerSettingsComponent.html" data-type="entity-link" >CustomizerSettingsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/CustomSnackbarComponent.html" data-type="entity-link" >CustomSnackbarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DashboardGanttComponent.html" data-type="entity-link" >DashboardGanttComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DashboardTiemposComponent.html" data-type="entity-link" >DashboardTiemposComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DashedLineChartComponent.html" data-type="entity-link" >DashedLineChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DataLabelsColumnChartComponent.html" data-type="entity-link" >DataLabelsColumnChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DataTableComponent.html" data-type="entity-link" >DataTableComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DatepickerActionButtonsComponent.html" data-type="entity-link" >DatepickerActionButtonsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DatepickerComponent.html" data-type="entity-link" >DatepickerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DatepickerOpenMethodComponent.html" data-type="entity-link" >DatepickerOpenMethodComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DdConnectedSortingComponent.html" data-type="entity-link" >DdConnectedSortingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DdConnectedSortingGroupComponent.html" data-type="entity-link" >DdConnectedSortingGroupComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DdCustomPlaceholderComponent.html" data-type="entity-link" >DdCustomPlaceholderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DdCustomPreviewComponent.html" data-type="entity-link" >DdCustomPreviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DdDisabledSortingComponent.html" data-type="entity-link" >DdDisabledSortingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DdEnterPredicateComponent.html" data-type="entity-link" >DdEnterPredicateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DdHorizontalSortingComponent.html" data-type="entity-link" >DdHorizontalSortingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DdOpenDraggableDialogComponent.html" data-type="entity-link" >DdOpenDraggableDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DdSortingComponent.html" data-type="entity-link" >DdSortingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogAnimationsComponent.html" data-type="entity-link" >DialogAnimationsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogAnimationsExampleDialog.html" data-type="entity-link" >DialogAnimationsExampleDialog</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogComponent.html" data-type="entity-link" >DialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogContentExampleDialog.html" data-type="entity-link" >DialogContentExampleDialog</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogFromMenuExampleDialog.html" data-type="entity-link" >DialogFromMenuExampleDialog</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogLaunchedFromMenuComponent.html" data-type="entity-link" >DialogLaunchedFromMenuComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogOverviewExampleDialog.html" data-type="entity-link" >DialogOverviewExampleDialog</a>
                            </li>
                            <li class="link">
                                <a href="components/DialogScrollableContentComponent.html" data-type="entity-link" >DialogScrollableContentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DigitalEmployeeRecordsComponent.html" data-type="entity-link" >DigitalEmployeeRecordsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DisabledDatepickerComponent.html" data-type="entity-link" >DisabledDatepickerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DisabledSelectComponent.html" data-type="entity-link" >DisabledSelectComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DisplayValueComponent.html" data-type="entity-link" >DisplayValueComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DistributedColumnChartComponent.html" data-type="entity-link" >DistributedColumnChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DividerComponent.html" data-type="entity-link" >DividerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DocumentsComponent.html" data-type="entity-link" >DocumentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpeaYearMonthPickerComponent.html" data-type="entity-link" >DpeaYearMonthPickerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpInlineCalendarComponent.html" data-type="entity-link" >DpInlineCalendarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpPaletterColorsComponent.html" data-type="entity-link" >DpPaletterColorsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpSelectedValueComponent.html" data-type="entity-link" >DpSelectedValueComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpStartDateComponent.html" data-type="entity-link" >DpStartDateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpTouchUiComponent.html" data-type="entity-link" >DpTouchUiComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DptuMomentJsDatesComponent.html" data-type="entity-link" >DptuMomentJsDatesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpwCustomDateClassesComponent.html" data-type="entity-link" >DpwCustomDateClassesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpwCustomFormatsComponent.html" data-type="entity-link" >DpwCustomFormatsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpwCustomIconComponent.html" data-type="entity-link" >DpwCustomIconComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpwDifferentLocaleComponent.html" data-type="entity-link" >DpwDifferentLocaleComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpwFilterValidationComponent.html" data-type="entity-link" >DpwFilterValidationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DpwMinMaxValidationComponent.html" data-type="entity-link" >DpwMinMaxValidationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DragDropComponent.html" data-type="entity-link" >DragDropComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DrpComparisonRangesComponent.html" data-type="entity-link" >DrpComparisonRangesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DrpFormsIntegrationComponent.html" data-type="entity-link" >DrpFormsIntegrationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DrpwcaSelectionStrategyComponent.html" data-type="entity-link" >DrpwcaSelectionStrategyComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DtwSortingPaginationFilteringComponent.html" data-type="entity-link" >DtwSortingPaginationFilteringComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DweBackdropSettingComponent.html" data-type="entity-link" >DweBackdropSettingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DynamicallyChangingColumnsDisplayedComponent.html" data-type="entity-link" >DynamicallyChangingColumnsDisplayedComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DynamicGridListComponent.html" data-type="entity-link" >DynamicGridListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EarningReportsComponent.html" data-type="entity-link" >EarningReportsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ECartComponent.html" data-type="entity-link" >ECartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ECategoriesComponent.html" data-type="entity-link" >ECategoriesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ECheckoutComponent.html" data-type="entity-link" >ECheckoutComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EcommerceComponent.html" data-type="entity-link" >EcommerceComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EcommercePageComponent.html" data-type="entity-link" >EcommercePageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ECreateCategoryComponent.html" data-type="entity-link" >ECreateCategoryComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ECreateOrderComponent.html" data-type="entity-link" >ECreateOrderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ECreateProductComponent.html" data-type="entity-link" >ECreateProductComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ECreateSellerComponent.html" data-type="entity-link" >ECreateSellerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ECustomerDetailsComponent.html" data-type="entity-link" >ECustomerDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ECustomersComponent.html" data-type="entity-link" >ECustomersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditAnEventComponent.html" data-type="entity-link" >EditAnEventComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditorsComponent.html" data-type="entity-link" >EditorsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EEditCategoryComponent.html" data-type="entity-link" >EEditCategoryComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EEditProductComponent.html" data-type="entity-link" >EEditProductComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EmailComponent.html" data-type="entity-link" >EmailComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EnrolledStudentsComponent.html" data-type="entity-link" >EnrolledStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EnrolledStudentsComponent-1.html" data-type="entity-link" >EnrolledStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EOrderDetailsComponent.html" data-type="entity-link" >EOrderDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EOrdersComponent.html" data-type="entity-link" >EOrdersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EOrderTrackingComponent.html" data-type="entity-link" >EOrderTrackingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EProductDetailsComponent.html" data-type="entity-link" >EProductDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EProductsGridComponent.html" data-type="entity-link" >EProductsGridComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EProductsListComponent.html" data-type="entity-link" >EProductsListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ERefundsComponent.html" data-type="entity-link" >ERefundsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EReviewsComponent.html" data-type="entity-link" >EReviewsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ESellerDetailsComponent.html" data-type="entity-link" >ESellerDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ESellersComponent.html" data-type="entity-link" >ESellersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EventDetailsComponent.html" data-type="entity-link" >EventDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EventsListComponent.html" data-type="entity-link" >EventsListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EventsPageComponent.html" data-type="entity-link" >EventsPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ExonerateComponent.html" data-type="entity-link" >ExonerateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ExpansionAsAccordionComponent.html" data-type="entity-link" >ExpansionAsAccordionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ExpansionComponent.html" data-type="entity-link" >ExpansionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ExternalHistoryItemComponent.html" data-type="entity-link" >ExternalHistoryItemComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FaqPageComponent.html" data-type="entity-link" >FaqPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FfThemingComponent.html" data-type="entity-link" >FfThemingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FfwErrorMessagesComponent.html" data-type="entity-link" >FfwErrorMessagesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FfWithHintsComponent.html" data-type="entity-link" >FfWithHintsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FfWithLabelComponent.html" data-type="entity-link" >FfWithLabelComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FfwPrefixSuffixComponent.html" data-type="entity-link" >FfwPrefixSuffixComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FileDropComponent.html" data-type="entity-link" >FileDropComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FileManagerComponent.html" data-type="entity-link" >FileManagerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FileUploadComponent.html" data-type="entity-link" >FileUploadComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FileUploaderComponent.html" data-type="entity-link" >FileUploaderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FilterOptionsComponent.html" data-type="entity-link" >FilterOptionsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FirstResponseTimeComponent.html" data-type="entity-link" >FirstResponseTimeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FooterComponent.html" data-type="entity-link" >FooterComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FooterRowTableComponent.html" data-type="entity-link" >FooterRowTableComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ForgotPasswordComponent.html" data-type="entity-link" >ForgotPasswordComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FormFieldAppearanceVariantsComponent.html" data-type="entity-link" >FormFieldAppearanceVariantsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FormFieldComponent.html" data-type="entity-link" >FormFieldComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FormsComponent.html" data-type="entity-link" >FormsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FreeCoursesComponent.html" data-type="entity-link" >FreeCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FreeCoursesComponent-1.html" data-type="entity-link" >FreeCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FuelConsumptionComponent.html" data-type="entity-link" >FuelConsumptionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FuelControlComponent.html" data-type="entity-link" >FuelControlComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/GalleryPageComponent.html" data-type="entity-link" >GalleryPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/GithubStyleAreaChartComponent.html" data-type="entity-link" >GithubStyleAreaChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/GradientLineChartComponent.html" data-type="entity-link" >GradientLineChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/GradientRadialbarChartComponent.html" data-type="entity-link" >GradientRadialbarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/GridListComponent.html" data-type="entity-link" >GridListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HdAgentsComponent.html" data-type="entity-link" >HdAgentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HdReportsComponent.html" data-type="entity-link" >HdReportsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HdTicketDetailsComponent.html" data-type="entity-link" >HdTicketDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HdTicketsComponent.html" data-type="entity-link" >HdTicketsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HeaderComponent.html" data-type="entity-link" >HeaderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HelpDeskComponent.html" data-type="entity-link" >HelpDeskComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HelpDeskPageComponent.html" data-type="entity-link" >HelpDeskPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HighlightFirstOptionComponent.html" data-type="entity-link" >HighlightFirstOptionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HorizontalComponent.html" data-type="entity-link" >HorizontalComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HorizontalListboxComponent.html" data-type="entity-link" >HorizontalListboxComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IconComponent.html" data-type="entity-link" >IconComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IconsComponent.html" data-type="entity-link" >IconsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/InboxComponent.html" data-type="entity-link" >InboxComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndirectCostsComponent.html" data-type="entity-link" >IndirectCostsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndirectCostsFormComponent.html" data-type="entity-link" >IndirectCostsFormComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/InputComponent.html" data-type="entity-link" >InputComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/InternalErrorComponent.html" data-type="entity-link" >InternalErrorComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/InvoiceDetailsComponent.html" data-type="entity-link" >InvoiceDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/InvoicesComponent.html" data-type="entity-link" >InvoicesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/InvoicesPageComponent.html" data-type="entity-link" >InvoicesPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/KanbanBoardComponent.html" data-type="entity-link" >KanbanBoardComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LbwComplexObjectAsValuesComponent.html" data-type="entity-link" >LbwComplexObjectAsValuesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LbwDisabledOptionsComponent.html" data-type="entity-link" >LbwDisabledOptionsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LbwFormsValidationComponent.html" data-type="entity-link" >LbwFormsValidationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LbwReactiveFormsComponent.html" data-type="entity-link" >LbwReactiveFormsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LCourseDetailsComponent.html" data-type="entity-link" >LCourseDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LCoursesComponent.html" data-type="entity-link" >LCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LCreateCourseComponent.html" data-type="entity-link" >LCreateCourseComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LeadConversationComponent.html" data-type="entity-link" >LeadConversationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LeadConversionComponent.html" data-type="entity-link" >LeadConversionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LEditCourseComponent.html" data-type="entity-link" >LEditCourseComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LineAreaChartComponent.html" data-type="entity-link" >LineAreaChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LineChartsComponent.html" data-type="entity-link" >LineChartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LineColumnAreaChartComponent.html" data-type="entity-link" >LineColumnAreaChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LineColumnChartComponent.html" data-type="entity-link" >LineColumnChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LInstructorsComponent.html" data-type="entity-link" >LInstructorsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ListboxComponent.html" data-type="entity-link" >ListboxComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ListComponent.html" data-type="entity-link" >ListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ListWithSectionsComponent.html" data-type="entity-link" >ListWithSectionsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ListWithSelectionComponent.html" data-type="entity-link" >ListWithSelectionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ListWithSingleSelectionComponent.html" data-type="entity-link" >ListWithSingleSelectionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LmsComponent.html" data-type="entity-link" >LmsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LmsPageComponent.html" data-type="entity-link" >LmsPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LockScreenComponent.html" data-type="entity-link" >LockScreenComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/LogoutComponent.html" data-type="entity-link" >LogoutComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ManufacturingOrderComponent.html" data-type="entity-link" >ManufacturingOrderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ManufacturingOrderDialogComponent.html" data-type="entity-link" >ManufacturingOrderDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ManufacturingOrdermktComponent.html" data-type="entity-link" >ManufacturingOrdermktComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ManufacturingOrderUploadAttachmentComponent.html" data-type="entity-link" >ManufacturingOrderUploadAttachmentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MapsPageComponent.html" data-type="entity-link" >MapsPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MaterialSymbolsComponent.html" data-type="entity-link" >MaterialSymbolsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MediaComponent.html" data-type="entity-link" >MediaComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MembersPageComponent.html" data-type="entity-link" >MembersPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MenusComponent.html" data-type="entity-link" >MenusComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MissingNullValuesAreaChartComponent.html" data-type="entity-link" >MissingNullValuesAreaChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MixedChartsComponent.html" data-type="entity-link" >MixedChartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MonochromePolarChartComponent.html" data-type="entity-link" >MonochromePolarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MoreChartsComponent.html" data-type="entity-link" >MoreChartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MostLeadsComponent.html" data-type="entity-link" >MostLeadsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MultipleFuComponent.html" data-type="entity-link" >MultipleFuComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MultipleHeaderFooterRowsComponent.html" data-type="entity-link" >MultipleHeaderFooterRowsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MultipleRadarChartComponent.html" data-type="entity-link" >MultipleRadarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MultipleRadialbarChartComponent.html" data-type="entity-link" >MultipleRadialbarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MultipleYaxisChartComponent.html" data-type="entity-link" >MultipleYaxisChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MyDriveComponent.html" data-type="entity-link" >MyDriveComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/MyProfileComponent.html" data-type="entity-link" >MyProfileComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NegativeValuesAreaChartComponent.html" data-type="entity-link" >NegativeValuesAreaChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NewCustomersThisMonthComponent.html" data-type="entity-link" >NewCustomersThisMonthComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NewLeadsComponent.html" data-type="entity-link" >NewLeadsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NewTicketsCreatedComponent.html" data-type="entity-link" >NewTicketsCreatedComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NewUsersComponent.html" data-type="entity-link" >NewUsersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NonConformityProductComponent.html" data-type="entity-link" >NonConformityProductComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NonConformityProductDetailComponent.html" data-type="entity-link" >NonConformityProductDetailComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NotFoundComponent.html" data-type="entity-link" >NotFoundComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NotificationsPageComponent.html" data-type="entity-link" >NotificationsPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ObjectiveGoalComponent.html" data-type="entity-link" >ObjectiveGoalComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ObjectivesComponent.html" data-type="entity-link" >ObjectivesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/OptionGroupsComponent.html" data-type="entity-link" >OptionGroupsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/OrderSummaryComponent.html" data-type="entity-link" >OrderSummaryComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/OverviewComponent.html" data-type="entity-link" >OverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/OverviewComponent-1.html" data-type="entity-link" >OverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PaginationComponent.html" data-type="entity-link" >PaginationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PaidCoursesComponent.html" data-type="entity-link" >PaidCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PaidCoursesComponent-1.html" data-type="entity-link" >PaidCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PerformanceOfAgentsComponent.html" data-type="entity-link" >PerformanceOfAgentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PerformanceOfAgentsComponent-1.html" data-type="entity-link" >PerformanceOfAgentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PersonalComponent.html" data-type="entity-link" >PersonalComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PieChartsComponent.html" data-type="entity-link" >PieChartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PieDonutChartComponent.html" data-type="entity-link" >PieDonutChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PieMonochromeChartComponent.html" data-type="entity-link" >PieMonochromeChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PizzaPartyAnnotatedComponent.html" data-type="entity-link" >PizzaPartyAnnotatedComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PizzaPartyComponent.html" data-type="entity-link" >PizzaPartyComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PlainInputComponent.html" data-type="entity-link" >PlainInputComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/planAddDetailDialogComponent.html" data-type="entity-link" >planAddDetailDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PlanListComponent.html" data-type="entity-link" >PlanListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmClientsComponent.html" data-type="entity-link" >PmClientsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmCreateProjectComponent.html" data-type="entity-link" >PmCreateProjectComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmCreateUserComponent.html" data-type="entity-link" >PmCreateUserComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmEditUserComponent.html" data-type="entity-link" >PmEditUserComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmKanbanBoardComponent.html" data-type="entity-link" >PmKanbanBoardComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmProjectOverviewComponent.html" data-type="entity-link" >PmProjectOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmProjectsListComponent.html" data-type="entity-link" >PmProjectsListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmTeamsComponent.html" data-type="entity-link" >PmTeamsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmUsersComponent.html" data-type="entity-link" >PmUsersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PolarChartsComponent.html" data-type="entity-link" >PolarChartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PolygonRadarChartComponent.html" data-type="entity-link" >PolygonRadarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PProjectsComponent.html" data-type="entity-link" >PProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PricingPageComponent.html" data-type="entity-link" >PricingPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PrivacyPolicyComponent.html" data-type="entity-link" >PrivacyPolicyComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProductDevelopmentComponent.html" data-type="entity-link" >ProductDevelopmentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProductsComponent.html" data-type="entity-link" >ProductsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileComponent.html" data-type="entity-link" >ProfileComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileInformationComponent.html" data-type="entity-link" >ProfileInformationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileIntroComponent.html" data-type="entity-link" >ProfileIntroComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfilePageComponent.html" data-type="entity-link" >ProfilePageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfileSettingsComponent.html" data-type="entity-link" >ProfileSettingsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProfitComponent.html" data-type="entity-link" >ProfitComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProgressBarComponent.html" data-type="entity-link" >ProgressBarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectDiscussionComponent.html" data-type="entity-link" >ProjectDiscussionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectManagementComponent.html" data-type="entity-link" >ProjectManagementComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectManagementPageComponent.html" data-type="entity-link" >ProjectManagementPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectsAnalysisComponent.html" data-type="entity-link" >ProjectsAnalysisComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectsComponent.html" data-type="entity-link" >ProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectsOverviewComponent.html" data-type="entity-link" >ProjectsOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectsProgressComponent.html" data-type="entity-link" >ProjectsProgressComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectsProgressComponent-1.html" data-type="entity-link" >ProjectsProgressComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectsRoadmapComponent.html" data-type="entity-link" >ProjectsRoadmapComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ProjectsRoadmapComponent-1.html" data-type="entity-link" >ProjectsRoadmapComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PurchaseRequisitionComponent.html" data-type="entity-link" >PurchaseRequisitionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PurchaseRequisitionFormComponent.html" data-type="entity-link" >PurchaseRequisitionFormComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/QuantityCounterComponent.html" data-type="entity-link" >QuantityCounterComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RadarChartsComponent.html" data-type="entity-link" >RadarChartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RadialBarChartsComponent.html" data-type="entity-link" >RadialBarChartsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RadioComponent.html" data-type="entity-link" >RadioComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RadiosWithNgmodelComponent.html" data-type="entity-link" >RadiosWithNgmodelComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RangeColumnChartComponent.html" data-type="entity-link" >RangeColumnChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RatioComponent.html" data-type="entity-link" >RatioComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ReadComponent.html" data-type="entity-link" >ReadComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RecentActivityComponent.html" data-type="entity-link" >RecentActivityComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RecentActivityComponent-1.html" data-type="entity-link" >RecentActivityComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RecentCustomerRatingComponent.html" data-type="entity-link" >RecentCustomerRatingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RecentCustomerRatingComponent-1.html" data-type="entity-link" >RecentCustomerRatingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RecentLeadsComponent.html" data-type="entity-link" >RecentLeadsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RecentLeadsComponent-1.html" data-type="entity-link" >RecentLeadsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RecentOrdersComponent.html" data-type="entity-link" >RecentOrdersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RecentOrdersComponent-1.html" data-type="entity-link" >RecentOrdersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RemixiconComponent.html" data-type="entity-link" >RemixiconComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RequireOptionSelectedComponent.html" data-type="entity-link" >RequireOptionSelectedComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ResetPasswordComponent.html" data-type="entity-link" >ResetPasswordComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RevenueComponent.html" data-type="entity-link" >RevenueComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RevenueComponent-1.html" data-type="entity-link" >RevenueComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RevenueGrowthComponent.html" data-type="entity-link" >RevenueGrowthComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RevenueGrowthComponent-1.html" data-type="entity-link" >RevenueGrowthComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RotatedLabelsColumnChartComponent.html" data-type="entity-link" >RotatedLabelsColumnChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RunningProjectsComponent.html" data-type="entity-link" >RunningProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SalesOverviewComponent.html" data-type="entity-link" >SalesOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SbwaAnnotatedCustomComponentComponent.html" data-type="entity-link" >SbwaAnnotatedCustomComponentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SbwaCustomComponentComponent.html" data-type="entity-link" >SbwaCustomComponentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SbwConfigurablePositionComponent.html" data-type="entity-link" >SbwConfigurablePositionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SearchPageComponent.html" data-type="entity-link" >SearchPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SelectComponent.html" data-type="entity-link" >SelectComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SelectCustomTriggerTextComponent.html" data-type="entity-link" >SelectCustomTriggerTextComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SelectMultipleSelectionComponent.html" data-type="entity-link" >SelectMultipleSelectionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SemiCircularGaugeRadialbarChartComponent.html" data-type="entity-link" >SemiCircularGaugeRadialbarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SettingsComponent.html" data-type="entity-link" >SettingsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SidebarComponent.html" data-type="entity-link" >SidebarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SidebarComponent-1.html" data-type="entity-link" >SidebarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SidebarComponent-2.html" data-type="entity-link" >SidebarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SidenavComponent.html" data-type="entity-link" >SidenavComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SignInComponent.html" data-type="entity-link" >SignInComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SignUpComponent.html" data-type="entity-link" >SignUpComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SimpleAutocompleteComponent.html" data-type="entity-link" >SimpleAutocompleteComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SimpleFormFieldComponent.html" data-type="entity-link" >SimpleFormFieldComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SimpleFuComponent.html" data-type="entity-link" >SimpleFuComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SlaMonitoringComponent.html" data-type="entity-link" >SlaMonitoringComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SlaMonitoringComponent-1.html" data-type="entity-link" >SlaMonitoringComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SliderComponent.html" data-type="entity-link" >SliderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SlideToggleComponent.html" data-type="entity-link" >SlideToggleComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SnackbarComponent.html" data-type="entity-link" >SnackbarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SocialPageComponent.html" data-type="entity-link" >SocialPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SplineAreaChartComponent.html" data-type="entity-link" >SplineAreaChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SqlViewerComponent.html" data-type="entity-link" >SqlViewerComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StackedAreaChartComponent.html" data-type="entity-link" >StackedAreaChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StackedChipsComponent.html" data-type="entity-link" >StackedChipsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StackedColumnChartComponent.html" data-type="entity-link" >StackedColumnChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StarRatingComponent.html" data-type="entity-link" >StarRatingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StarterComponent.html" data-type="entity-link" >StarterComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StatsComponent.html" data-type="entity-link" >StatsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StDisplaysErrorsItStepsComponent.html" data-type="entity-link" >StDisplaysErrorsItStepsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SteplineLineChartComponent.html" data-type="entity-link" >SteplineLineChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StepperAnimationsComponent.html" data-type="entity-link" >StepperAnimationsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StepperComponent.html" data-type="entity-link" >StepperComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StepperHeaderPositionComponent.html" data-type="entity-link" >StepperHeaderPositionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StepperLabelBottomPositionComponent.html" data-type="entity-link" >StepperLabelBottomPositionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StepperLazyContentRenderingComponent.html" data-type="entity-link" >StepperLazyContentRenderingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StepperOverviewComponent.html" data-type="entity-link" >StepperOverviewComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StrockedCircularGaugeRadialbarChartComponent.html" data-type="entity-link" >StrockedCircularGaugeRadialbarChartComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StudentsProgressComponent.html" data-type="entity-link" >StudentsProgressComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StudentsProgressComponent-1.html" data-type="entity-link" >StudentsProgressComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StWithFormsComponent.html" data-type="entity-link" >StWithFormsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/StylingColumnsUtagColumnNamesComponent.html" data-type="entity-link" >StylingColumnsUtagColumnNamesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SwacErrorstatematcherComponent.html" data-type="entity-link" >SwacErrorstatematcherComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SwOptionGroupsComponent.html" data-type="entity-link" >SwOptionGroupsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SwRequiredStepsComponent.html" data-type="entity-link" >SwRequiredStepsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SwResetOptionComponent.html" data-type="entity-link" >SwResetOptionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableComponent.html" data-type="entity-link" >TableComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TablesComponent.html" data-type="entity-link" >TablesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableWithFilteringComponent.html" data-type="entity-link" >TableWithFilteringComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableWithPaginationComponent.html" data-type="entity-link" >TableWithPaginationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableWithSelectionComponent.html" data-type="entity-link" >TableWithSelectionComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableWithSortingComponent.html" data-type="entity-link" >TableWithSortingComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableWithStickyColumnsComponent.html" data-type="entity-link" >TableWithStickyColumnsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableWithStickyFooterComponent.html" data-type="entity-link" >TableWithStickyFooterComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TableWithStickyHeaderComponent.html" data-type="entity-link" >TableWithStickyHeaderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TabsComponent.html" data-type="entity-link" >TabsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TasksStatsComponent.html" data-type="entity-link" >TasksStatsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TeamMembersComponent.html" data-type="entity-link" >TeamMembersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TeamMembersComponent-1.html" data-type="entity-link" >TeamMembersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TeamMembersComponent-2.html" data-type="entity-link" >TeamMembersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TeamMembersComponent-3.html" data-type="entity-link" >TeamMembersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TeamsComponent.html" data-type="entity-link" >TeamsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TermsConditionsComponent.html" data-type="entity-link" >TermsConditionsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TestimonialsPageComponent.html" data-type="entity-link" >TestimonialsPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TgwAsynchronouslyLoadingTcComponent.html" data-type="entity-link" >TgwAsynchronouslyLoadingTcComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TicketsByChannelComponent.html" data-type="entity-link" >TicketsByChannelComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TicketsByTypeComponent.html" data-type="entity-link" >TicketsByTypeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TicketsClosedComponent.html" data-type="entity-link" >TicketsClosedComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TicketsInProgressComponent.html" data-type="entity-link" >TicketsInProgressComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TicketsOpenComponent.html" data-type="entity-link" >TicketsOpenComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TicketsResolvedComponent.html" data-type="entity-link" >TicketsResolvedComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TicketsSolvedAndCreatedComponent.html" data-type="entity-link" >TicketsSolvedAndCreatedComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TimelineComponent.html" data-type="entity-link" >TimelineComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TimelinePageComponent.html" data-type="entity-link" >TimelinePageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TimeSpendingsComponent.html" data-type="entity-link" >TimeSpendingsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TmpArtaccountComponent.html" data-type="entity-link" >TmpArtaccountComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TmpItemBudgetComponent.html" data-type="entity-link" >TmpItemBudgetComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TodaysCourseComponent.html" data-type="entity-link" >TodaysCourseComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToDoListComponent.html" data-type="entity-link" >ToDoListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToDoListComponent-1.html" data-type="entity-link" >ToDoListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToDoListComponent-2.html" data-type="entity-link" >ToDoListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToDoListComponent-3.html" data-type="entity-link" >ToDoListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToDoListComponent-4.html" data-type="entity-link" >ToDoListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToDoListComponent-5.html" data-type="entity-link" >ToDoListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToolbarComponent.html" data-type="entity-link" >ToolbarComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TooltipComponent.html" data-type="entity-link" >TooltipComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopCustomersComponent.html" data-type="entity-link" >TopCustomersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopCustomersComponent-1.html" data-type="entity-link" >TopCustomersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopInstructorsComponent.html" data-type="entity-link" >TopInstructorsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopInstructorsComponent-1.html" data-type="entity-link" >TopInstructorsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopRatedCoursesComponent.html" data-type="entity-link" >TopRatedCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopRatedCoursesComponent-1.html" data-type="entity-link" >TopRatedCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopSalesLocationsComponent.html" data-type="entity-link" >TopSalesLocationsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopSellersComponent.html" data-type="entity-link" >TopSellersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopSellersComponent-1.html" data-type="entity-link" >TopSellersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopSellingProductsComponent.html" data-type="entity-link" >TopSellingProductsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TopSellingProductsComponent-1.html" data-type="entity-link" >TopSellingProductsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalCoursesSalesComponent.html" data-type="entity-link" >TotalCoursesSalesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalCustomersComponent.html" data-type="entity-link" >TotalCustomersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalEarningsComponent.html" data-type="entity-link" >TotalEarningsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalInstructorsComponent.html" data-type="entity-link" >TotalInstructorsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalLeadsComponent.html" data-type="entity-link" >TotalLeadsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalMembersComponent.html" data-type="entity-link" >TotalMembersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalOrdersComponent.html" data-type="entity-link" >TotalOrdersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalOrdersComponent-1.html" data-type="entity-link" >TotalOrdersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalOrdersComponent-2.html" data-type="entity-link" >TotalOrdersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalProjectsComponent.html" data-type="entity-link" >TotalProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalProjectsComponent-1.html" data-type="entity-link" >TotalProjectsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalRefundsComponent.html" data-type="entity-link" >TotalRefundsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalRevenueComponent.html" data-type="entity-link" >TotalRevenueComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalRevenueComponent-1.html" data-type="entity-link" >TotalRevenueComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalSalesComponent.html" data-type="entity-link" >TotalSalesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TransactionsHistoryComponent.html" data-type="entity-link" >TransactionsHistoryComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TransactionsHistoryComponent-1.html" data-type="entity-link" >TransactionsHistoryComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TreeComponent.html" data-type="entity-link" >TreeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TwaShowHideDelayComponent.html" data-type="entity-link" >TwaShowHideDelayComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TwDynamicDataComponent.html" data-type="entity-link" >TwDynamicDataComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TwExpandableRowsComponent.html" data-type="entity-link" >TwExpandableRowsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TwFlatNodesComponent.html" data-type="entity-link" >TwFlatNodesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TwMaterialDesignRipplesComponent.html" data-type="entity-link" >TwMaterialDesignRipplesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TwNestedNodesComponent.html" data-type="entity-link" >TwNestedNodesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TwPartiallyLoadedDataComponent.html" data-type="entity-link" >TwPartiallyLoadedDataComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TwReOrderableColumnsComponent.html" data-type="entity-link" >TwReOrderableColumnsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TypographyComponent.html" data-type="entity-link" >TypographyComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UiElementsComponent.html" data-type="entity-link" >UiElementsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UploadPlanDialogComponent.html" data-type="entity-link" >UploadPlanDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UserProfileComponent.html" data-type="entity-link" >UserProfileComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UsersComponent.html" data-type="entity-link" >UsersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UsersListComponent.html" data-type="entity-link" >UsersListComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UsersPageComponent.html" data-type="entity-link" >UsersPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UtilitiesComponent.html" data-type="entity-link" >UtilitiesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/UtwaCustomLabelTemplateComponent.html" data-type="entity-link" >UtwaCustomLabelTemplateComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VacationAssociatesComponent.html" data-type="entity-link" >VacationAssociatesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VacationEditDialogComponent.html" data-type="entity-link" >VacationEditDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VacationReportComponent.html" data-type="entity-link" >VacationReportComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VacationReportPayComponent.html" data-type="entity-link" >VacationReportPayComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VacationRequestComponent.html" data-type="entity-link" >VacationRequestComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VacationRequestDialogComponent.html" data-type="entity-link" >VacationRequestDialogComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VacationSupervisorComponent.html" data-type="entity-link" >VacationSupervisorComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VerticalComponent.html" data-type="entity-link" >VerticalComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VideoCoursesComponent.html" data-type="entity-link" >VideoCoursesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/VideosComponent.html" data-type="entity-link" >VideosComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/WelcomeComponent.html" data-type="entity-link" >WelcomeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/WelcomeComponent-1.html" data-type="entity-link" >WelcomeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/WelcomeComponent-2.html" data-type="entity-link" >WelcomeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/WidgetsComponent.html" data-type="entity-link" >WidgetsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/WizardComponent.html" data-type="entity-link" >WizardComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/WorkCardComponent.html" data-type="entity-link" >WorkCardComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/WorkingScheduleComponent.html" data-type="entity-link" >WorkingScheduleComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/WorkingScheduleComponent-1.html" data-type="entity-link" >WorkingScheduleComponent</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/DynamicDataSource.html" data-type="entity-link" >DynamicDataSource</a>
                            </li>
                            <li class="link">
                                <a href="classes/DynamicFlatNode.html" data-type="entity-link" >DynamicFlatNode</a>
                            </li>
                            <li class="link">
                                <a href="classes/ExampleDataSource.html" data-type="entity-link" >ExampleDataSource</a>
                            </li>
                            <li class="link">
                                <a href="classes/LoadmoreFlatNode.html" data-type="entity-link" >LoadmoreFlatNode</a>
                            </li>
                            <li class="link">
                                <a href="classes/LoadmoreNode.html" data-type="entity-link" >LoadmoreNode</a>
                            </li>
                            <li class="link">
                                <a href="classes/MyErrorStateMatcher.html" data-type="entity-link" >MyErrorStateMatcher</a>
                            </li>
                            <li class="link">
                                <a href="classes/MyErrorStateMatcher-1.html" data-type="entity-link" >MyErrorStateMatcher</a>
                            </li>
                            <li class="link">
                                <a href="classes/TableExpandableRowsExample.html" data-type="entity-link" >TableExpandableRowsExample</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/ActiveLeadsService.html" data-type="entity-link" >ActiveLeadsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ActiveStudentsService.html" data-type="entity-link" >ActiveStudentsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ActiveUsersService.html" data-type="entity-link" >ActiveUsersService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AverageDailySalesService.html" data-type="entity-link" >AverageDailySalesService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AverageEnrollmentRateService.html" data-type="entity-link" >AverageEnrollmentRateService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AveResolutionTimeService.html" data-type="entity-link" >AveResolutionTimeService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicAreaChartService.html" data-type="entity-link" >BasicAreaChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicBoxplotChartService.html" data-type="entity-link" >BasicBoxplotChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicBubbleChartService.html" data-type="entity-link" >BasicBubbleChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicCandlestickChartService.html" data-type="entity-link" >BasicCandlestickChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicColumnChartService.html" data-type="entity-link" >BasicColumnChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicHeatmapChartService.html" data-type="entity-link" >BasicHeatmapChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicLineChartService.html" data-type="entity-link" >BasicLineChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicPieChartService.html" data-type="entity-link" >BasicPieChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicPolarChartService.html" data-type="entity-link" >BasicPolarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicRadarChartService.html" data-type="entity-link" >BasicRadarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicRadialbarChartService.html" data-type="entity-link" >BasicRadialbarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicRangeAreaChartService.html" data-type="entity-link" >BasicRangeAreaChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicScatterChartService.html" data-type="entity-link" >BasicScatterChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicTimelineChartService.html" data-type="entity-link" >BasicTimelineChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BasicTreemapChartService.html" data-type="entity-link" >BasicTreemapChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BrushLineChart2Service.html" data-type="entity-link" >BrushLineChart2Service</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BrushLineChartService.html" data-type="entity-link" >BrushLineChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ChartMonthsService.html" data-type="entity-link" >ChartMonthsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ChartYearsService.html" data-type="entity-link" >ChartYearsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ClientPaymentStatusService.html" data-type="entity-link" >ClientPaymentStatusService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ClockinsReportService.html" data-type="entity-link" >ClockinsReportService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ComplaintsService.html" data-type="entity-link" >ComplaintsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CourseSalesService.html" data-type="entity-link" >CourseSalesService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CustomAngleCircleRadialbarChartService.html" data-type="entity-link" >CustomAngleCircleRadialbarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CustomerSatisfactionService.html" data-type="entity-link" >CustomerSatisfactionService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CustomizerSettingsService.html" data-type="entity-link" >CustomizerSettingsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DashedLineChartService.html" data-type="entity-link" >DashedLineChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DataLabelsColumnChartService.html" data-type="entity-link" >DataLabelsColumnChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DistributedColumnChartService.html" data-type="entity-link" >DistributedColumnChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DynamicDatabase.html" data-type="entity-link" >DynamicDatabase</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/EarningReportsService.html" data-type="entity-link" >EarningReportsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/EficienciaHelperService.html" data-type="entity-link" >EficienciaHelperService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ExonerateService.html" data-type="entity-link" >ExonerateService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/externalHistoryItemService.html" data-type="entity-link" >externalHistoryItemService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/FirstResponseTimeService.html" data-type="entity-link" >FirstResponseTimeService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/FiveDayRangeSelectionStrategy.html" data-type="entity-link" >FiveDayRangeSelectionStrategy</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/GradientLineChartService.html" data-type="entity-link" >GradientLineChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/GradientRadialbarChartService.html" data-type="entity-link" >GradientRadialbarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/IdleTimeoutService.html" data-type="entity-link" >IdleTimeoutService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/IndirectCostsService.html" data-type="entity-link" >IndirectCostsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LeadConversationService.html" data-type="entity-link" >LeadConversationService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LeadConversionService.html" data-type="entity-link" >LeadConversionService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LineAreaChartService.html" data-type="entity-link" >LineAreaChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LineColumnAreaChartService.html" data-type="entity-link" >LineColumnAreaChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LineColumnChartService.html" data-type="entity-link" >LineColumnChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LoadmoreDatabase.html" data-type="entity-link" >LoadmoreDatabase</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MissingNullValuesAreaChartService.html" data-type="entity-link" >MissingNullValuesAreaChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MonochromePolarChartService.html" data-type="entity-link" >MonochromePolarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MostLeadsService.html" data-type="entity-link" >MostLeadsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MultipleRadarChartService.html" data-type="entity-link" >MultipleRadarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MultipleRadialbarChartService.html" data-type="entity-link" >MultipleRadialbarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MultipleYaxisChartService.html" data-type="entity-link" >MultipleYaxisChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/NegativeValuesAreaChartService.html" data-type="entity-link" >NegativeValuesAreaChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/NewLeadsService.html" data-type="entity-link" >NewLeadsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/NewTicketsCreatedService.html" data-type="entity-link" >NewTicketsCreatedService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/NewUsersService.html" data-type="entity-link" >NewUsersService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/NotificationService.html" data-type="entity-link" >NotificationService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/OrderSummaryService.html" data-type="entity-link" >OrderSummaryService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/OverviewService.html" data-type="entity-link" >OverviewService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PieDonutChartService.html" data-type="entity-link" >PieDonutChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PieMonochromeChartService.html" data-type="entity-link" >PieMonochromeChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PolygonRadarChartService.html" data-type="entity-link" >PolygonRadarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ProfitService.html" data-type="entity-link" >ProfitService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ProjectsAnalysisService.html" data-type="entity-link" >ProjectsAnalysisService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ProjectsProgressService.html" data-type="entity-link" >ProjectsProgressService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ProjectsProgressService-1.html" data-type="entity-link" >ProjectsProgressService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ProjectsRoadmapService.html" data-type="entity-link" >ProjectsRoadmapService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ProjectsRoadmapService-1.html" data-type="entity-link" >ProjectsRoadmapService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PurchaseRequisitionService.html" data-type="entity-link" >PurchaseRequisitionService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RangeColumnChartService.html" data-type="entity-link" >RangeColumnChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RevenueGrowthService.html" data-type="entity-link" >RevenueGrowthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RevenueGrowthService-1.html" data-type="entity-link" >RevenueGrowthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RevenueService.html" data-type="entity-link" >RevenueService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RevenueService-1.html" data-type="entity-link" >RevenueService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RotatedLabelsColumnChartService.html" data-type="entity-link" >RotatedLabelsColumnChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SemiCircularGaugeRadialbarChartService.html" data-type="entity-link" >SemiCircularGaugeRadialbarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SplineAreaChartService.html" data-type="entity-link" >SplineAreaChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SqlConsultService.html" data-type="entity-link" >SqlConsultService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/StackedAreaChartService.html" data-type="entity-link" >StackedAreaChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/StackedColumnChartService.html" data-type="entity-link" >StackedColumnChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SteplineLineChartService.html" data-type="entity-link" >SteplineLineChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/StorageService.html" data-type="entity-link" >StorageService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/StrockedCircularGaugeRadialbarChartService.html" data-type="entity-link" >StrockedCircularGaugeRadialbarChartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TasksStatsService.html" data-type="entity-link" >TasksStatsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TicketsByChannelService.html" data-type="entity-link" >TicketsByChannelService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TicketsByTypeService.html" data-type="entity-link" >TicketsByTypeService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TicketsClosedService.html" data-type="entity-link" >TicketsClosedService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TicketsInProgressService.html" data-type="entity-link" >TicketsInProgressService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TicketsOpenService.html" data-type="entity-link" >TicketsOpenService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TicketsResolvedService.html" data-type="entity-link" >TicketsResolvedService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TicketsSolvedAndCreatedService.html" data-type="entity-link" >TicketsSolvedAndCreatedService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TimeSpendingsService.html" data-type="entity-link" >TimeSpendingsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TmpArtAccountService.html" data-type="entity-link" >TmpArtAccountService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TmpItemBudgetService.html" data-type="entity-link" >TmpItemBudgetService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ToggleService.html" data-type="entity-link" >ToggleService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TotalCoursesSalesService.html" data-type="entity-link" >TotalCoursesSalesService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TotalLeadsService.html" data-type="entity-link" >TotalLeadsService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TotalSalesService.html" data-type="entity-link" >TotalSalesService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/VacationRequestService.html" data-type="entity-link" >VacationRequestService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/WelcomeService.html" data-type="entity-link" >WelcomeService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/WelcomeService-1.html" data-type="entity-link" >WelcomeService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/WorkCardService.html" data-type="entity-link" >WorkCardService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#guards-links"' :
                            'data-bs-target="#xs-guards-links"' }>
                            <span class="icon ion-ios-lock"></span>
                            <span>Guards</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="guards-links"' : 'id="xs-guards-links"' }>
                            <li class="link">
                                <a href="guards/unsavedChangesGuard.html" data-type="entity-link" >unsavedChangesGuard</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/AccruedVacationRecord.html" data-type="entity-link" >AccruedVacationRecord</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/AcumuladoDepto.html" data-type="entity-link" >AcumuladoDepto</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Car.html" data-type="entity-link" >Car</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CauseNonConformity.html" data-type="entity-link" >CauseNonConformity</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ChartResult.html" data-type="entity-link" >ChartResult</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ChipColor.html" data-type="entity-link" >ChipColor</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/customer.html" data-type="entity-link" >customer</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Department.html" data-type="entity-link" >Department</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DialogData.html" data-type="entity-link" >DialogData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Disposition.html" data-type="entity-link" >Disposition</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ExampleFlatNode.html" data-type="entity-link" >ExampleFlatNode</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ExampleTab.html" data-type="entity-link" >ExampleTab</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/FaseGantt.html" data-type="entity-link" >FaseGantt</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/FilaExcel.html" data-type="entity-link" >FilaExcel</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Food.html" data-type="entity-link" >Food</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/FoodNode.html" data-type="entity-link" >FoodNode</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/FoodNode-1.html" data-type="entity-link" >FoodNode</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Fruit.html" data-type="entity-link" >Fruit</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LoginResponse.html" data-type="entity-link" >LoginResponse</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ManagerInfo.html" data-type="entity-link" >ManagerInfo</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ManufacturingOrder.html" data-type="entity-link" >ManufacturingOrder</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ManufacturingOrderDetail.html" data-type="entity-link" >ManufacturingOrderDetail</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/MarcajeResumen.html" data-type="entity-link" >MarcajeResumen</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/NonConformityProduct.html" data-type="entity-link" >NonConformityProduct</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/NonConformityProductDetail.html" data-type="entity-link" >NonConformityProductDetail</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Notification.html" data-type="entity-link" >Notification</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Objective.html" data-type="entity-link" >Objective</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ObjectiveGoalDetail.html" data-type="entity-link" >ObjectiveGoalDetail</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-1.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-2.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-3.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-4.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-5.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-6.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-7.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-8.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-9.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-10.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-11.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-12.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-13.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-14.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-15.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-16.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-17.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-18.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-19.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-20.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-21.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-22.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-23.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-24.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-25.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-26.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-27.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-28.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-29.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-30.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-31.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-32.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-33.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-34.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-35.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-36.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-37.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-38.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-39.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-40.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-41.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-42.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-43.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-44.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-45.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-46.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-47.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-48.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-49.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-50.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-51.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-52.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-53.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-54.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-55.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-56.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-57.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-58.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-59.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-60.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-61.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-62.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-63.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-64.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-65.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-66.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-67.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-68.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-69.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-70.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-71.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-72.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-73.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-74.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-75.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-76.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-77.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-78.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-79.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-80.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-81.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-82.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-83.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-84.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-85.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-86.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PeriodicElement-87.html" data-type="entity-link" >PeriodicElement</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PlanDetail.html" data-type="entity-link" >PlanDetail</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PlanHeader.html" data-type="entity-link" >PlanHeader</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PlanType.html" data-type="entity-link" >PlanType</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Pokemon.html" data-type="entity-link" >Pokemon</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PokemonGroup.html" data-type="entity-link" >PokemonGroup</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Product.html" data-type="entity-link" >Product</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ProductAttachment.html" data-type="entity-link" >ProductAttachment</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PurchaseReqRow.html" data-type="entity-link" >PurchaseReqRow</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/requestDetail.html" data-type="entity-link" >requestDetail</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/requestHeader.html" data-type="entity-link" >requestHeader</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/RoleDetail.html" data-type="entity-link" >RoleDetail</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Section.html" data-type="entity-link" >Section</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SolicitudEficiencia.html" data-type="entity-link" >SolicitudEficiencia</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/State.html" data-type="entity-link" >State</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StateGroup.html" data-type="entity-link" >StateGroup</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Task.html" data-type="entity-link" >Task</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Tile.html" data-type="entity-link" >Tile</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Transaction.html" data-type="entity-link" >Transaction</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Transaction-1.html" data-type="entity-link" >Transaction</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Transaction-2.html" data-type="entity-link" >Transaction</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TransportOperator.html" data-type="entity-link" >TransportOperator</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TypeCar.html" data-type="entity-link" >TypeCar</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/UploadedFile.html" data-type="entity-link" >UploadedFile</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/User.html" data-type="entity-link" >User</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/User-1.html" data-type="entity-link" >User</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/UserData.html" data-type="entity-link" >UserData</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/UserRole.html" data-type="entity-link" >UserRole</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Vegetable.html" data-type="entity-link" >Vegetable</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/VistaConfig.html" data-type="entity-link" >VistaConfig</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/WorkOrder.html" data-type="entity-link" >WorkOrder</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});

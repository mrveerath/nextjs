"use client"
import React from 'react';
import WareHouseForm from './Component/Details/WareHouseForm';
import IncidentReportForm from './Component/Details/IncidentReports.form';
import DepartmentForm from './Component/Department/Department.Form';
import LiabilityForm from './Component/Transaction/Liability.form';
import MaintainanceForm from './Component/Details/Maintainance.form';


export default function HomePage(): React.ReactElement {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center dark:bg-zinc-900 p-4">
            {/* <LiabilityForm /> */}
            <MaintainanceForm />
        </div>
    );
}
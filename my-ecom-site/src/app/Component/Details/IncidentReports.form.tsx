import { IIncident_Reports } from "@/models/schemas/Incident.reports"
import React, { useEffect, useState } from "react"
import { dummyAdmin } from "./lll"

export default function IncidentReportForm({ handleSubmit }: { handleSubmit: (data: Partial<IIncident_Reports>) => void }): React.ReactElement {
    const [incidentReportDetail, setIncidentReportDetail] = useState<Partial<IIncident_Reports>>({
        date: new Date().toISOString().split('T')[0],
        type: "",
        description: "",
    })
    
    const incidentType = ["theft", "damage", "accident", "other"]
    
    const handleIncidentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setIncidentReportDetail(prev => ({ ...prev, [name]: value }))
    }

    const [dummyEmployees, setDummyEmployees] = useState(dummyAdmin)
    const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
    const [employeeSearchField, setEmployeeSearchField] = useState("")
    const [showEmployeeList, setShowEmployeeList] = useState(false)
    const [filteredEmployees, setFilteredEmployees] = useState(dummyAdmin)

    useEffect(() => {
        const newEmployees = dummyEmployees.filter((employee: any) => {
            return (
                `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(employeeSearchField.toLowerCase()) ||
                employee.email.toLowerCase().includes(employeeSearchField.toLowerCase())
            )
        })
        setFilteredEmployees(newEmployees)
    }, [employeeSearchField, dummyEmployees])

    const handleEmployeeSelect = (employee: any) => {
        setSelectedEmployee(employee)
        setEmployeeSearchField(`${employee.firstName} ${employee.lastName}`)
        setShowEmployeeList(false)
    }

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        handleSubmit({
            ...incidentReportDetail,
            reportedBy: selectedEmployee?.id || null
        })
    }

    return (
        <form onSubmit={handleFormSubmit} className="space-y-4 w-[600px]">
            <div className="flex flex-col">
                <label className="text-pink-600 font-bold" htmlFor="date">Date Of Incident</label>
                <input
                    type="date"
                    name="date"
                    className="p-2 outline-none bg-zinc-200 dark:bg-zinc-900 border-2 rounded w-full focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
                    value={incidentReportDetail.date}
                    onChange={handleIncidentChange}
                />
            </div>
            
            <div className="flex flex-col">
                <label className="text-pink-600 font-bold" htmlFor="type">Incident Type</label>
                <select
                    className="p-2 outline-none bg-zinc-200 dark:bg-zinc-900 border-2 rounded w-full focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
                    value={incidentReportDetail.type} 
                    onChange={handleIncidentChange} 
                    name="type" 
                    id="type"
                >
                    <option value="" disabled>Select Incident Type</option>
                    {incidentType.map((type, index) => (
                        <option key={index} value={type}>{type}</option>
                    ))}
                </select>
            </div>
            
            <div className="flex flex-col relative">
                <label className="text-pink-600 font-bold" htmlFor="reportedBy">Reported by</label>
                <input
                    value={employeeSearchField}
                    onFocus={() => setShowEmployeeList(true)}
                    onChange={(e) => setEmployeeSearchField(e.target.value)}
                    onBlur={() => setTimeout(() => {setShowEmployeeList(false)} , 500)}
                    className="p-2 outline-none bg-zinc-200 dark:bg-zinc-900 border-2 rounded w-full focus:ring-2 focus:ring-pink-600 focus:border-pink-600"
                    type="text"
                />
                {showEmployeeList && (
                    <div className="absolute top-full left-0 right-0 bg-white dark:bg-zinc-800 border rounded shadow-lg z-10 mt-1 max-h-60 overflow-auto">
                        {filteredEmployees.map((employee: any) => (
                            <div 
                                key={employee.id}
                                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer"
                                onClick={() => handleEmployeeSelect(employee)}
                            >
                                {employee.firstName} {employee.lastName} ({employee.email})
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            <div className="flex flex-col">
                <label className="text-pink-600 font-bold" htmlFor="description">Description</label>
                <textarea 
                    name="description"
                    id="description"
                    value={incidentReportDetail.description} 
                    onChange={handleIncidentChange}
                    className="p-2 outline-none bg-zinc-200 dark:bg-zinc-900 border-2 rounded w-full focus:ring-2 focus:ring-pink-600 focus:border-pink-600 min-h-[100px]"
                />
            </div>
            
            <button 
                type="submit"
                className="bg-pink-600 text-white py-2 px-4 rounded hover:bg-pink-700 transition-colors"
            >
                Submit Report
            </button>
        </form>
    )
}
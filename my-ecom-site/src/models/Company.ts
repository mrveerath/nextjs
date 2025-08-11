import mongoose, { Document, Schema, Types } from "mongoose"
import { IBankAccount } from "./schemas/BankAccount"
import { I_Inventory } from "./inventrylog.model"
import { IAdmin } from "./admin.model"
import { IDepartment } from "./schemas/Department"
import { IPerson } from "./schemas/Person"
import { IShare_Holder } from "./schemas/ShareHolder"
import { ICallCenterAgent } from "./Admins/CallCenterAgents"
import { IAccountant } from "./Admins/RegionalAccountants"
import { IRegionalDeliveryDriver } from "./Admins/DeliveryDriver"
import { IDeliveryBoy } from "./Admins/DeliveryBoy"
export interface ICo_Ordinates {
    latitude: number
    longitude: number
}
interface IBranding extends Document {
    logoUri: string
    slogan: string
    primaryColor: string
    secondaryColor: string
}
interface IFinancial extends Document {
    totalRevenue: number
    totalExpenses: number
    taxIdentificationNumber: string
    cashInHands: number
    sourceOfCashInHand: string
    bankAccounts: IBankAccount[]
}
interface ILicence extends Document {
    _id:Types.ObjectId
    licenceType: string
    licenceNumber: string
    issuedBy: string
    issuedDate: Date
    expiryDate: Date
}
interface ILegal extends Document {
    termsOfService: string
    privacyPolicy: string
    licences: ILicence[]
    complainceStatus: string
}
export interface ISocial_Media {
    facebook: string
    instagram: string
    tiktok: string
    twitter: string
    reddit: string
}
export interface IContacts extends Document {
    email: string
    phone: string
    website: string
    supportEmail: string
    socialMedia?: ISocial_Media
}
export interface IAddress {
    street: string
    city: string
    state: string
    country: string
    postalCode: string
}
export interface IAudit_Log extends Document {
    _id:Types.ObjectId
    action: string
    staff: IAdmin
    affectedResources: string
    details: string
    ipAddress: string
}
export interface IWarehouse extends Document {
    name: string
    headRegion: IRegions
    districts: string[]
    manager: IAdmin
    address: IAddress
    inventory: I_Inventory[]
    securityGuards: IAdmin[]
    deliveryDrivers: IAdmin[]
    deliveryBoys:IDeliveryBoy[]
    inventories:I_Inventory[]
    staffs: IAdmin[]
    coOrdinates:ICo_Ordinates
    
}
export interface IRegions extends Document {
    _id:Types.ObjectId
    name: string
    contact: IContacts
    foundDate: Date
    departments: IDepartment[]
    address: IAddress
    registeredPerson: IPerson
    employeeCount: number
    warehouse: IWarehouse[]
    regionalAccountant:IAccountant
    deliveryDriver:IRegionalDeliveryDriver
    employess: IAdmin[]
    callCenterAgents: ICallCenterAgent[]
    auditlog: IAudit_Log[]
}
export interface ICompany extends Document {
    _id:Types.ObjectId
    name: string,
    legalName: string,
    registrationNumber: string,
    contact: IContacts
    foundDate: Date
    status: 'active' | 'inactive' | 'suspended'
    branding: IBranding
    financials: IFinancial
    legal: ILegal
    departments: IDepartment[]
    employeeCount: number
    partners: IPerson[]
    registeredPerson: IPerson
    shareHolders: IShare_Holder[]
    auditLog: IAudit_Log[]
    regions: IRegions[]
}
'use client'

import { useState } from 'react'
import {
  tabs,
  TabId,
  indexGuideEntries,
  commercialMfgData,
  hospitalExemptionData,
  preGmpData,
  phaseIGmpData,
  sponsorDirectoryData,
  trialMappingData,
  definitionsData,
  CommercialMfgRow,
  SponsorDirectoryRow,
  TrialMappingRow,
} from '@/lib/stakeholder-data'

// ─── Reusable table component for Organisation-style sheets ───
function OrganisationTable({ data, title, scope }: { data: CommercialMfgRow[]; title: string; scope: string }) {
  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-600 mt-1">{scope}</p>
      </div>
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th colSpan={8} className="px-3 py-2 text-left font-semibold border-r border-gray-600">ORGANISATION DETAILS</th>
              <th colSpan={3} className="px-3 py-2 text-left font-semibold border-r border-gray-600">REGULATORY & CAPACITY</th>
              <th colSpan={5} className="px-3 py-2 text-left font-semibold">KEY CONTACTS</th>
            </tr>
            <tr className="bg-gray-700 text-white">
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Organisation Name</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Organisation Type</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Cell Therapy Type(s)</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">GMP Status</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Country</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">City / Region</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Address</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap border-r border-gray-600">Website</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Regulatory Status</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">FDA Registered</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap border-r border-gray-600">Autologous Specialisation</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Primary Contact Name</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Contact Title / Role</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Contact Email</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Contact Phone</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">LinkedIn</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-3 py-2 font-medium text-gray-900 whitespace-nowrap">{row.organisationName}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.organisationType}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.cellTherapyTypes}</td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                    row.gmpStatus.includes('Commercial') ? 'bg-green-100 text-green-800' :
                    row.gmpStatus.includes('Phase I') ? 'bg-blue-100 text-blue-800' :
                    row.gmpStatus.includes('Pre-GMP') ? 'bg-yellow-100 text-yellow-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {row.gmpStatus}
                  </span>
                </td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.country}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.cityRegion}</td>
                <td className="px-3 py-2 text-gray-700">{row.address}</td>
                <td className="px-3 py-2 text-blue-600 whitespace-nowrap border-r border-gray-200">{row.website}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.regulatoryStatus}</td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                    row.fdaRegistered === 'Yes' ? 'bg-green-100 text-green-800' :
                    row.fdaRegistered === 'No' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {row.fdaRegistered}
                  </span>
                </td>
                <td className="px-3 py-2 text-gray-700 border-r border-gray-200">{row.autologousSpecialisation}</td>
                <td className="px-3 py-2 text-gray-900 font-medium whitespace-nowrap">{row.primaryContactName}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.contactTitleRole}</td>
                <td className="px-3 py-2 text-blue-600 whitespace-nowrap">{row.contactEmail}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.contactPhone}</td>
                <td className="px-3 py-2 text-blue-600 whitespace-nowrap">{row.linkedIn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Sponsor Directory Table ───
function SponsorDirectoryTable({ data }: { data: SponsorDirectoryRow[] }) {
  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900">STAKEHOLDER INTELLIGENCE | Sponsor Directory</h2>
        <p className="text-sm text-gray-600 mt-1">Scope: Organisations sponsoring autologous cell therapy programs (approved and pipeline). Includes pharma, biotech, academic and non-profit sponsors.</p>
      </div>
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th colSpan={4} className="px-3 py-2 text-left font-semibold border-r border-gray-600">ORGANISATION</th>
              <th colSpan={4} className="px-3 py-2 text-left font-semibold border-r border-gray-600">PROGRAMME DETAILS</th>
              <th colSpan={2} className="px-3 py-2 text-left font-semibold border-r border-gray-600">REGULATORY</th>
              <th colSpan={3} className="px-3 py-2 text-left font-semibold">KEY CONTACTS</th>
            </tr>
            <tr className="bg-gray-700 text-white">
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Sponsor Organisation</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Sponsor Type</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Headquarters</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap border-r border-gray-600">Country</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Cell Therapy Focus</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Cell Type(s)</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Approved Products</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap border-r border-gray-600">No. Pipeline Programs</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Lead Indication(s)</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap border-r border-gray-600">IND/CTA Holder</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Regulatory Contact Name</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Regulatory Contact Email</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Contact No.</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-3 py-2 font-medium text-gray-900 whitespace-nowrap">{row.sponsorOrganisation}</td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                    row.sponsorType.includes('Pharma') ? 'bg-indigo-100 text-indigo-800' :
                    row.sponsorType.includes('Biotech') ? 'bg-teal-100 text-teal-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {row.sponsorType}
                  </span>
                </td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.headquarters}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap border-r border-gray-200">{row.country}</td>
                <td className="px-3 py-2 text-gray-700">{row.cellTherapyFocus}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.cellTypes}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.approvedProducts}</td>
                <td className="px-3 py-2 text-center font-medium text-gray-900 border-r border-gray-200">{row.pipelinePrograms}</td>
                <td className="px-3 py-2 text-gray-700">{row.leadIndications}</td>
                <td className="px-3 py-2 whitespace-nowrap border-r border-gray-200">
                  <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">{row.indCtaHolder}</span>
                </td>
                <td className="px-3 py-2 text-gray-900 font-medium whitespace-nowrap">{row.regulatoryContactName}</td>
                <td className="px-3 py-2 text-blue-600 whitespace-nowrap">{row.regulatoryContactEmail}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.contactNo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Trial Mapping Table ───
function TrialMappingTable({ data }: { data: TrialMappingRow[] }) {
  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900">STAKEHOLDER INTELLIGENCE | Trial Mapping: Sponsor → Manufacturer → Trial Site</h2>
        <p className="text-sm text-gray-600 mt-1">Scope: Dissection of who is the SPONSOR, the MANUFACTURER, and where the TRIAL is carried out – with key contacts for each of these 3 parties.</p>
      </div>
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th colSpan={6} className="px-3 py-2 text-left font-semibold border-r border-gray-600">CLINICAL TRIAL DETAILS</th>
              <th colSpan={5} className="px-3 py-2 text-left font-semibold border-r border-gray-600">SPONSOR</th>
              <th colSpan={6} className="px-3 py-2 text-left font-semibold border-r border-gray-600">MANUFACTURER</th>
              <th colSpan={4} className="px-3 py-2 text-left font-semibold">TRIAL SITE</th>
            </tr>
            <tr className="bg-gray-700 text-white">
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">NCT / EudraCT Number</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Trial Title (Short)</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Phase</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Cell Type</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Indication</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap border-r border-gray-600">Status</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Sponsor Name</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Sponsor Type</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Sponsor Country</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Sponsor Contact Name</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap border-r border-gray-600">Sponsor Contact Email</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Manufacturer Name</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Manufacturer Type</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Manufacturer Country</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Mfg GMP Level</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Mfg Contact Name</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap border-r border-gray-600">Mfg Contact Email</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Trial Site Name</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Site Country</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">Principal Investigator</th>
              <th className="px-3 py-2 text-left font-medium whitespace-nowrap">PI Contact Details</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-3 py-2 font-mono text-gray-900 whitespace-nowrap">{row.nctNumber}</td>
                <td className="px-3 py-2 text-gray-700">{row.trialTitle}</td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                    row.phase.includes('III') ? 'bg-green-100 text-green-800' :
                    row.phase.includes('II') ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {row.phase}
                  </span>
                </td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.cellType}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.indication}</td>
                <td className="px-3 py-2 whitespace-nowrap border-r border-gray-200">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                    row.status === 'Recruiting' ? 'bg-green-100 text-green-800' :
                    row.status.includes('Active') ? 'bg-blue-100 text-blue-800' :
                    row.status.includes('Not yet') ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-3 py-2 text-gray-900 font-medium whitespace-nowrap">{row.sponsorName}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.sponsorType}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.sponsorCountry}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.sponsorContactName}</td>
                <td className="px-3 py-2 text-blue-600 whitespace-nowrap border-r border-gray-200">{row.sponsorContactEmail}</td>
                <td className="px-3 py-2 text-gray-900 font-medium whitespace-nowrap">{row.manufacturerName}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.manufacturerType}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.manufacturerCountry}</td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                    row.mfgGmpLevel.includes('Commercial') ? 'bg-green-100 text-green-800' :
                    row.mfgGmpLevel.includes('Phase I') ? 'bg-blue-100 text-blue-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {row.mfgGmpLevel}
                  </span>
                </td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.mfgContactName}</td>
                <td className="px-3 py-2 text-blue-600 whitespace-nowrap border-r border-gray-200">{row.mfgContactEmail}</td>
                <td className="px-3 py-2 text-gray-900 font-medium whitespace-nowrap">{row.trialSiteName}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.siteCountry}</td>
                <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{row.principalInvestigator}</td>
                <td className="px-3 py-2 text-blue-600">{row.piContactDetails}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Main Page ───
export default function StakeholderIntelligencePage() {
  const [activeTab, setActiveTab] = useState<TabId>('index')

  const renderContent = () => {
    switch (activeTab) {
      case 'index':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">U.S. & Europe Autologous Cell Therapy Market</h2>
              <p className="text-base text-gray-700 mt-1 font-medium">STAKEHOLDER INTELLIGENCE FRAMEWORK</p>
              <p className="text-sm text-gray-500 mt-2">Autologous Cell Therapy Manufacturers | MSC &middot; T-Cell &middot; HEK &middot; iPSC | U.S. & Europe</p>
            </div>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-gray-800 text-white">
                    <th className="px-4 py-3 text-left font-semibold">Sheet Name</th>
                    <th className="px-4 py-3 text-left font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {indexGuideEntries.map((entry, i) => (
                    <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 cursor-pointer transition-colors`}
                      onClick={() => {
                        const tabMap: Record<string, TabId> = {
                          'Index & Guide': 'index',
                          'Commercial MFG': 'commercial-mfg',
                          'Hospital Exemption': 'hospital-exemption',
                          'Pre-GMP Facilities': 'pre-gmp',
                          'Phase I GMP Sites': 'phase-i-gmp',
                          'Sponsor Directory': 'sponsor-directory',
                          'Trial Mapping': 'trial-mapping',
                          'Definitions & Notes': 'definitions',
                        }
                        const target = tabMap[entry.sheet]
                        if (target) setActiveTab(target)
                      }}
                    >
                      <td className="px-4 py-3 font-medium text-blue-700 underline">{entry.sheet}</td>
                      <td className="px-4 py-3 text-gray-700">{entry.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">
                <strong>SCOPE NOTE:</strong> This workbook maps manufacturers and contacts for facilities manufacturing Cell Therapies currently at pre-GMP or GMP grade for Phase I / clinical trial enabling purposes.
              </p>
            </div>
          </div>
        )

      case 'commercial-mfg':
        return (
          <OrganisationTable
            data={commercialMfgData}
            title="STAKEHOLDER INTELLIGENCE | Commercial MFG"
            scope="Scope: Manufacturers currently producing approved autologous cell therapies at commercial GMP scale (U.S. & Europe). Includes in-house and CDMO models."
          />
        )

      case 'hospital-exemption':
        return (
          <OrganisationTable
            data={hospitalExemptionData}
            title="STAKEHOLDER INTELLIGENCE | Hospital Exemption"
            scope="Scope: EU Hospital Exemption (Article 28, ATMP Regulation) facilities manufacturing autologous cell therapies on a non-routine, patient-specific basis."
          />
        )

      case 'pre-gmp':
        return (
          <OrganisationTable
            data={preGmpData}
            title="STAKEHOLDER INTELLIGENCE | Pre-GMP Facilities"
            scope="Scope: Facilities at pre-GMP stage conducting process development to manufacture and support Phase I trials. Includes biotech, academic, and CDMO process development divisions."
          />
        )

      case 'phase-i-gmp':
        return (
          <OrganisationTable
            data={phaseIGmpData}
            title="STAKEHOLDER INTELLIGENCE | Phase I GMP Sites"
            scope="Scope: GMP-grade manufacturing sites enabling Phase I autologous cell therapy trials. Includes CDMOs, academic GMP units, and in-house sponsor facilities."
          />
        )

      case 'sponsor-directory':
        return <SponsorDirectoryTable data={sponsorDirectoryData} />

      case 'trial-mapping':
        return <TrialMappingTable data={trialMappingData} />

      case 'definitions':
        return (
          <div>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900">STAKEHOLDER INTELLIGENCE | Definitions, Abbreviations</h2>
            </div>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-gray-800 text-white">
                    <th className="px-4 py-3 text-left font-semibold w-40">Abbreviation</th>
                    <th className="px-4 py-3 text-left font-semibold">Definition</th>
                  </tr>
                </thead>
                <tbody>
                  {definitionsData.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 font-bold text-gray-900">{row.abbreviation}</td>
                      <td className="px-4 py-3 text-gray-700">{row.definition}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                U.S. & Europe Autologous Cell Therapy Market
              </h1>
              <p className="text-sm text-gray-500 mt-1">Stakeholder Intelligence Framework | Coherent Market Insights</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
                {commercialMfgData.length + hospitalExemptionData.length + preGmpData.length + phaseIGmpData.length} Facilities
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {sponsorDirectoryData.length} Sponsors
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {trialMappingData.length} Trials Mapped
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Demo data banner */}
      <div className="max-w-[1800px] mx-auto px-4 mt-4">
        <div className="bg-amber-50 border border-amber-300 rounded-lg px-4 py-2 text-center">
          <p className="text-sm text-amber-800">
            NOTE: All the data in the dashboard is demo data. No real-world data is related to this.
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-[1800px] mx-auto px-4 mt-4">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="flex overflow-x-auto border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-teal-600 text-teal-700 bg-teal-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6">
            {renderContent()}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 pb-6">
        <div className="max-w-[1800px] mx-auto px-4 text-center text-xs text-gray-400">
          Stakeholder Intelligence Framework | Autologous Cell Therapy Market | Demo Data Only
        </div>
      </footer>
    </div>
  )
}

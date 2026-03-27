'use client'

import { useState } from 'react'

// ========== DEMO DATA ==========

interface Proposition1Row {
  sNo: number
  customerName: string
  businessOverview: string
  industryVertical: string
  totalAnnualRevenue: string
  primaryFocusAreas: string
  ownershipType: string
  keyContactPerson: string
  designation: string
  emailAddress: string
  phone: string
  linkedIn: string
  websiteUrl: string
}

interface Proposition2Row extends Proposition1Row {
  primaryMotivation: string
  keyPainPoints: string
  upcomingTriggers: string
}

interface Proposition3Row extends Proposition2Row {
  budgetOwnership: string
  procurementModel: string
  preferredEngagement: string
  contractPreference: string
  preferredSolutionType: string
  preferredDeployment: string
  integrationRequirements: string
  performanceExpectations: string
  benchmarkingSummary: string
  additionalNotes: string
}

const industrialVerticals = [
  'Automotive',
  'Telecom',
  'Data Centers',
  'Industrial',
  'Aerospace & Defense',
  'Energy',
  'Consumer Electronics',
  'Healthcare'
]

const focusAreas = [
  'Design & Engineering, High-Speed/Data Connectors',
  'Materials & Plating, RF & Fiber Optic Connectors',
  'Manufacturing & Assembly, Testing & Validation',
  'High-Speed/Data Connectors, Design & Engineering',
  'RF & Fiber Optic Connectors, Materials & Plating',
  'Testing & Validation, Manufacturing & Assembly'
]

const ownershipTypes = ['Public', 'Private', 'Partnership', 'Public', 'Private', 'Private']

const motivations = [
  'High-speed data transmission, reliability',
  'Miniaturization, cost optimization',
  'Compliance with standards, reliability',
  'Cost optimization, high-speed data transmission',
  'Reliability, miniaturization'
]

const painPoints = [
  'Signal loss, connector durability',
  'Miniaturization challenges, supply chain disruptions',
  'Compatibility issues, cost pressures',
  'Connector durability, miniaturization challenges',
  'Supply chain disruptions, signal loss'
]

const triggers = [
  '5G rollout, data center upgrades',
  'EV expansion, industrial automation',
  'Aerospace modernization, renewable energy projects',
  'Data center upgrades, EV expansion',
  '5G rollout, industrial automation'
]

const budgetOwners = ['Engineering', 'Procurement', 'R&D', 'Operations', 'IT Infrastructure']
const procurementModels = ['Direct sourcing from manufacturers', 'Distributor-led procurement', 'OEM partnerships', 'Hybrid sourcing', 'Direct sourcing from manufacturers']
const engagementTypes = ['Component supplier', 'Solution provider', 'Design partner', 'Full-system integrator', 'Component supplier']
const contractPreferences = ['Long-term supply agreements', 'Annual contracts', 'Volume-based pricing', 'Project-based sourcing', 'Long-term supply agreements']
const solutionTypes = ['Standard connectors', 'Customized connectors', 'High-speed connectors', 'Ruggedized connectors', 'Fiber optic solutions']
const deploymentModels = ['Embedded within equipment', 'Modular integration', 'Retrofit applications', 'Embedded within equipment', 'Modular integration']
const integrationReqs = [
  'Compatibility with cables, PCBs, compliance with IEC/ISO standards',
  'Interoperability with existing infrastructure, PCB compatibility',
  'Compliance with IEC/ISO standards, system integration',
  'PCB compatibility, interoperability with existing infrastructure',
  'System integration, compliance with IEC/ISO standards'
]
const performanceExpects = [
  'High data rates, low signal loss, durability',
  'Thermal resistance, compliance with safety standards',
  'Durability, high data rates, low signal loss',
  'Low signal loss, thermal resistance',
  'Compliance with safety standards, durability'
]

const companyNames = [
  'TE Connectivity', 'Amphenol Corporation', 'Molex LLC', 'JAE Electronics',
  'Hirose Electric', 'Smiths Interconnect', 'ITT Inc.', 'Bel Fuse Inc.',
  'Radiall SA', 'Fischer Connectors', 'LEMO Group', 'Samtec Inc.',
  'Harting Technology', 'Phoenix Contact', 'Weidmüller Interface'
]

const contactNames = [
  'James Richardson', 'Sarah Mitchell', 'Michael Chen', 'Emily Thompson',
  'David Kowalski', 'Jessica Patel', 'Robert Williams', 'Amanda Garcia',
  'Christopher Lee', 'Michelle Zhang', 'Andrew Nakamura', 'Laura Fernandez',
  'Thomas Baker', 'Sophia Kim', 'Daniel Martinez'
]

const designations = [
  'VP, Engineering', 'Director of Procurement', 'Head of R&D',
  'Chief Technology Officer', 'SVP, Operations', 'Director of Product Development',
  'Head of Manufacturing', 'Managing Director', 'VP, Quality Assurance',
  'Director of Supply Chain', 'Chief Operations Officer', 'Head of Connector Engineering',
  'VP, Strategic Sourcing', 'Director of Design Engineering', 'Head of Testing & Validation'
]

function generateProp1Data(): Proposition1Row[] {
  return companyNames.map((name, i) => ({
    sNo: i + 1,
    customerName: name,
    businessOverview: `Leading connector manufacturer with operations in ${industrialVerticals[i % industrialVerticals.length].toLowerCase()} sector, serving global OEMs and EMS providers`,
    industryVertical: industrialVerticals[i % industrialVerticals.length],
    totalAnnualRevenue: `$${(Math.floor(Math.random() * 15000) + 500)}M`,
    primaryFocusAreas: focusAreas[i % focusAreas.length],
    ownershipType: ownershipTypes[i % ownershipTypes.length],
    keyContactPerson: contactNames[i],
    designation: designations[i],
    emailAddress: `${contactNames[i].split(' ')[0].toLowerCase()}.${contactNames[i].split(' ')[1].toLowerCase()}@${name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '')}.com`,
    phone: `+1-${String(Math.floor(Math.random() * 900 + 100))}-${String(Math.floor(Math.random() * 900 + 100))}-${String(Math.floor(Math.random() * 9000 + 1000))}`,
    linkedIn: `linkedin.com/in/${contactNames[i].toLowerCase().replace(/ /g, '-')}`,
    websiteUrl: `www.${name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '')}.com`
  }))
}

function generateProp2Data(): Proposition2Row[] {
  return generateProp1Data().map((row, i) => ({
    ...row,
    primaryMotivation: motivations[i % motivations.length],
    keyPainPoints: painPoints[i % painPoints.length],
    upcomingTriggers: triggers[i % triggers.length]
  }))
}

function generateProp3Data(): Proposition3Row[] {
  return generateProp2Data().map((row, i) => ({
    ...row,
    budgetOwnership: budgetOwners[i % budgetOwners.length],
    procurementModel: procurementModels[i % procurementModels.length],
    preferredEngagement: engagementTypes[i % engagementTypes.length],
    contractPreference: contractPreferences[i % contractPreferences.length],
    preferredSolutionType: solutionTypes[i % solutionTypes.length],
    preferredDeployment: deploymentModels[i % deploymentModels.length],
    integrationRequirements: integrationReqs[i % integrationReqs.length],
    performanceExpectations: performanceExpects[i % performanceExpects.length],
    benchmarkingSummary: `${['High', 'Medium-High', 'Medium', 'Strong'][i % 4]} potential — ${['established connector manufacturer with broad portfolio', 'specialized in high-speed data connectors', 'strong in ruggedized and military-grade connectors', 'growing presence in fiber optic connector space'][i % 4]}`,
    additionalNotes: `${['Priority target for Q2 outreach', 'Follow-up scheduled post-Electronica', 'RFP expected in next quarter', 'Currently evaluating 3 connector suppliers', 'Strong fit for premium tier'][i % 5]}`
  }))
}

// ========== COMPONENT ==========

interface Props {
  title?: string
  height?: number
}

export default function CustomerIntelligencePropositions({ title, height }: Props) {
  const [activeProposition, setActiveProposition] = useState<1 | 2 | 3>(1)
  const [searchTerm, setSearchTerm] = useState('')

  const prop1Data = generateProp1Data()
  const prop2Data = generateProp2Data()
  const prop3Data = generateProp3Data()

  const filterBySearch = <T extends { customerName: string; industryVertical: string }>(data: T[]) => {
    if (!searchTerm) return data
    const term = searchTerm.toLowerCase()
    return data.filter(row =>
      row.customerName.toLowerCase().includes(term) ||
      row.industryVertical.toLowerCase().includes(term)
    )
  }

  const thClass = "px-3 py-2 text-left text-xs font-semibold text-white uppercase tracking-wider whitespace-nowrap bg-[#4472C4] border border-[#3461a8] sticky top-0 z-10"
  const tdClass = "px-3 py-2 text-xs text-gray-800 border border-gray-200 whitespace-nowrap"
  const tdWrapClass = "px-3 py-2 text-xs text-gray-800 border border-gray-200 min-w-[200px] max-w-[300px] whitespace-normal"

  const groupHeaderClass = "px-3 py-2 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4472C4] border border-[#3461a8] sticky top-0 z-10 text-center"

  return (
    <div>
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
        <p className="text-sm font-semibold text-blue-900">
          Global Cable Connectors Market - Customer Database
        </p>
        <p className="text-xs text-blue-700 mt-1">
          Verified directory and insight on customers
        </p>
      </div>

      {/* Proposition Tabs */}
      <div className="flex gap-2 mb-4">
        {([1, 2, 3] as const).map(num => (
          <button
            key={num}
            onClick={() => setActiveProposition(num)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeProposition === num
                ? 'bg-[#4472C4] text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Proposition {num} - {num === 1 ? 'Standard' : num === 2 ? 'Advance' : 'Premium'}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by customer name or industry..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800"
        />
      </div>

      {/* Proposition 1 - Standard */}
      {activeProposition === 1 && (
        <div className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto overflow-y-auto" style={{ maxHeight: height ? height - 120 : 500 }}>
            <table className="min-w-full">
              <thead>
                <tr>
                  <th rowSpan={2} className={thClass}>S.No.</th>
                  <th colSpan={6} className={groupHeaderClass}>Customer Information</th>
                  <th colSpan={6} className={groupHeaderClass}>Contact Details</th>
                </tr>
                <tr>
                  <th className={thClass}>Customer Name / Company Name</th>
                  <th className={thClass}>Business Overview<br/><span className="font-normal text-[10px]">(Scale of Operations, Role in Cable Connector Ecosystem, Geographic Presence)</span></th>
                  <th className={thClass}>Industry Vertical<br/><span className="font-normal text-[10px]">(Automotive, Telecom, Data Centers, Industrial, Aerospace & Defense, Energy, Consumer Electronics, Healthcare)</span></th>
                  <th className={thClass}>Total Annual Revenue (US$ Million)</th>
                  <th className={thClass}>Primary Cable Connector Focus Areas<br/><span className="font-normal text-[10px]">(Design & Engineering, Materials & Plating, Manufacturing & Assembly, High-Speed/Data Connectors, RF & Fiber Optic Connectors, Testing & Validation)</span></th>
                  <th className={thClass}>Ownership Type<br/><span className="font-normal text-[10px]">(Public / Private / Partnership)</span></th>
                  <th className={thClass}>Key Contact Person</th>
                  <th className={thClass}>Designation / Role</th>
                  <th className={thClass}>Email Address</th>
                  <th className={thClass}>Phone / WhatsApp Number</th>
                  <th className={thClass}>LinkedIn Profile</th>
                  <th className={thClass}>Website URL</th>
                </tr>
              </thead>
              <tbody>
                {filterBySearch(prop1Data).map((row, i) => (
                  <tr key={row.sNo} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className={tdClass}>{row.sNo}</td>
                    <td className={`${tdClass} font-medium`}>{row.customerName}</td>
                    <td className={tdWrapClass}>{row.businessOverview}</td>
                    <td className={tdClass}>{row.industryVertical}</td>
                    <td className={tdClass}>{row.totalAnnualRevenue}</td>
                    <td className={tdWrapClass}>{row.primaryFocusAreas}</td>
                    <td className={tdClass}>{row.ownershipType}</td>
                    <td className={tdClass}>{row.keyContactPerson}</td>
                    <td className={tdClass}>{row.designation}</td>
                    <td className={tdClass}>{row.emailAddress}</td>
                    <td className={tdClass}>{row.phone}</td>
                    <td className={tdClass}>{row.linkedIn}</td>
                    <td className={tdClass}>{row.websiteUrl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Proposition 2 - Advance */}
      {activeProposition === 2 && (
        <div className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto overflow-y-auto" style={{ maxHeight: height ? height - 120 : 500 }}>
            <table className="min-w-full">
              <thead>
                <tr>
                  <th rowSpan={2} className={thClass}>S.No.</th>
                  <th colSpan={6} className={groupHeaderClass}>Customer Information</th>
                  <th colSpan={6} className={groupHeaderClass}>Contact Details</th>
                  <th colSpan={3} className={groupHeaderClass}>Professional Drivers</th>
                </tr>
                <tr>
                  <th className={thClass}>Customer Name / Company Name</th>
                  <th className={thClass}>Business Overview<br/><span className="font-normal text-[10px]">(Scale of Operations, Role in Cable Connector Ecosystem, Geographic Presence)</span></th>
                  <th className={thClass}>Industry Vertical<br/><span className="font-normal text-[10px]">(Automotive, Telecom, Data Centers, Industrial, Aerospace & Defense, Energy, Consumer Electronics, Healthcare)</span></th>
                  <th className={thClass}>Total Annual Revenue (US$ Million)</th>
                  <th className={thClass}>Primary Cable Connector Focus Areas<br/><span className="font-normal text-[10px]">(Design & Engineering, Materials & Plating, Manufacturing & Assembly, High-Speed/Data Connectors, RF & Fiber Optic Connectors, Testing & Validation)</span></th>
                  <th className={thClass}>Ownership Type<br/><span className="font-normal text-[10px]">(Public / Private / Partnership)</span></th>
                  <th className={thClass}>Key Contact Person</th>
                  <th className={thClass}>Designation / Role</th>
                  <th className={thClass}>Email Address</th>
                  <th className={thClass}>Phone / WhatsApp Number</th>
                  <th className={thClass}>LinkedIn Profile</th>
                  <th className={thClass}>Website URL</th>
                  <th className={thClass}>Primary Motivation for Connector Procurement<br/><span className="font-normal text-[10px]">(High-speed data transmission, reliability, miniaturization, cost optimization, compliance with standards)</span></th>
                  <th className={thClass}>Key Pain Points<br/><span className="font-normal text-[10px]">(Signal loss, connector durability, miniaturization challenges, supply chain disruptions, compatibility issues, cost pressures)</span></th>
                  <th className={thClass}>Upcoming Triggers and Initiatives<br/><span className="font-normal text-[10px]">(5G rollout, EV expansion, data center upgrades, industrial automation, aerospace modernization, renewable energy projects)</span></th>
                </tr>
              </thead>
              <tbody>
                {filterBySearch(prop2Data).map((row, i) => (
                  <tr key={row.sNo} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className={tdClass}>{row.sNo}</td>
                    <td className={`${tdClass} font-medium`}>{row.customerName}</td>
                    <td className={tdWrapClass}>{row.businessOverview}</td>
                    <td className={tdClass}>{row.industryVertical}</td>
                    <td className={tdClass}>{row.totalAnnualRevenue}</td>
                    <td className={tdWrapClass}>{row.primaryFocusAreas}</td>
                    <td className={tdClass}>{row.ownershipType}</td>
                    <td className={tdClass}>{row.keyContactPerson}</td>
                    <td className={tdClass}>{row.designation}</td>
                    <td className={tdClass}>{row.emailAddress}</td>
                    <td className={tdClass}>{row.phone}</td>
                    <td className={tdClass}>{row.linkedIn}</td>
                    <td className={tdClass}>{row.websiteUrl}</td>
                    <td className={tdWrapClass}>{row.primaryMotivation}</td>
                    <td className={tdWrapClass}>{row.keyPainPoints}</td>
                    <td className={tdWrapClass}>{row.upcomingTriggers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Proposition 3 - Premium */}
      {activeProposition === 3 && (
        <div className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto overflow-y-auto" style={{ maxHeight: height ? height - 120 : 500 }}>
            <table className="min-w-full">
              <thead>
                <tr>
                  <th rowSpan={2} className={thClass}>S.No.</th>
                  <th colSpan={6} className={groupHeaderClass}>Customer Information</th>
                  <th colSpan={6} className={groupHeaderClass}>Contact Details</th>
                  <th colSpan={3} className={groupHeaderClass}>Professional Drivers</th>
                  <th colSpan={4} className={groupHeaderClass}>Purchasing Behaviour Metrics</th>
                  <th colSpan={4} className={groupHeaderClass}>Solution Requirements</th>
                  <th colSpan={2} className={groupHeaderClass}>CMI Insights</th>
                </tr>
                <tr>
                  <th className={thClass}>Customer Name / Company Name</th>
                  <th className={thClass}>Business Overview<br/><span className="font-normal text-[10px]">(Scale of Operations, Role in Cable Connector Ecosystem, Geographic Presence)</span></th>
                  <th className={thClass}>Industry Vertical<br/><span className="font-normal text-[10px]">(Automotive, Telecom, Data Centers, Industrial, Aerospace & Defense, Energy, Consumer Electronics, Healthcare)</span></th>
                  <th className={thClass}>Total Annual Revenue (US$ Million)</th>
                  <th className={thClass}>Primary Cable Connector Focus Areas<br/><span className="font-normal text-[10px]">(Design & Engineering, Materials & Plating, Manufacturing & Assembly, High-Speed/Data Connectors, RF & Fiber Optic Connectors, Testing & Validation)</span></th>
                  <th className={thClass}>Ownership Type<br/><span className="font-normal text-[10px]">(Public / Private / Partnership)</span></th>
                  <th className={thClass}>Key Contact Person</th>
                  <th className={thClass}>Designation / Role</th>
                  <th className={thClass}>Email Address</th>
                  <th className={thClass}>Phone / WhatsApp Number</th>
                  <th className={thClass}>LinkedIn Profile</th>
                  <th className={thClass}>Website URL</th>
                  <th className={thClass}>Primary Motivation for Connector Procurement<br/><span className="font-normal text-[10px]">(High-speed data transmission, reliability, miniaturization, cost optimization, compliance with standards)</span></th>
                  <th className={thClass}>Key Pain Points<br/><span className="font-normal text-[10px]">(Signal loss, connector durability, miniaturization challenges, supply chain disruptions, compatibility issues, cost pressures)</span></th>
                  <th className={thClass}>Upcoming Triggers and Initiatives<br/><span className="font-normal text-[10px]">(5G rollout, EV expansion, data center upgrades, industrial automation, aerospace modernization, renewable energy projects)</span></th>
                  <th className={thClass}>Budget Ownership<br/><span className="font-normal text-[10px]">(Engineering, Procurement, R&D, Operations, IT Infrastructure)</span></th>
                  <th className={thClass}>Procurement Model<br/><span className="font-normal text-[10px]">(Direct sourcing, distributor-led, OEM partnerships, hybrid sourcing)</span></th>
                  <th className={thClass}>Preferred Engagement Type<br/><span className="font-normal text-[10px]">(Component supplier, solution provider, design partner, full-system integrator)</span></th>
                  <th className={thClass}>Contract Preference<br/><span className="font-normal text-[10px]">(Long-term supply agreements, annual contracts, volume-based pricing, project-based sourcing)</span></th>
                  <th className={thClass}>Preferred Solution Type<br/><span className="font-normal text-[10px]">(Standard, customized, high-speed, ruggedized, fiber optic)</span></th>
                  <th className={thClass}>Preferred Deployment Model<br/><span className="font-normal text-[10px]">(Embedded within equipment, modular integration, retrofit applications)</span></th>
                  <th className={thClass}>Integration Requirements<br/><span className="font-normal text-[10px]">(Compatibility with cables, PCBs, systems, compliance with IEC/ISO standards)</span></th>
                  <th className={thClass}>Performance Expectations<br/><span className="font-normal text-[10px]">(High data rates, low signal loss, durability, thermal resistance, compliance with safety standards)</span></th>
                  <th className={thClass}>Customer Benchmarking Summary (Potential Customers)</th>
                  <th className={thClass}>Additional Comments / Notes By CMI Team</th>
                </tr>
              </thead>
              <tbody>
                {filterBySearch(prop3Data).map((row, i) => (
                  <tr key={row.sNo} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className={tdClass}>{row.sNo}</td>
                    <td className={`${tdClass} font-medium`}>{row.customerName}</td>
                    <td className={tdWrapClass}>{row.businessOverview}</td>
                    <td className={tdClass}>{row.industryVertical}</td>
                    <td className={tdClass}>{row.totalAnnualRevenue}</td>
                    <td className={tdWrapClass}>{row.primaryFocusAreas}</td>
                    <td className={tdClass}>{row.ownershipType}</td>
                    <td className={tdClass}>{row.keyContactPerson}</td>
                    <td className={tdClass}>{row.designation}</td>
                    <td className={tdClass}>{row.emailAddress}</td>
                    <td className={tdClass}>{row.phone}</td>
                    <td className={tdClass}>{row.linkedIn}</td>
                    <td className={tdClass}>{row.websiteUrl}</td>
                    <td className={tdWrapClass}>{row.primaryMotivation}</td>
                    <td className={tdWrapClass}>{row.keyPainPoints}</td>
                    <td className={tdWrapClass}>{row.upcomingTriggers}</td>
                    <td className={tdClass}>{row.budgetOwnership}</td>
                    <td className={tdWrapClass}>{row.procurementModel}</td>
                    <td className={tdClass}>{row.preferredEngagement}</td>
                    <td className={tdWrapClass}>{row.contractPreference}</td>
                    <td className={tdWrapClass}>{row.preferredSolutionType}</td>
                    <td className={tdClass}>{row.preferredDeployment}</td>
                    <td className={tdWrapClass}>{row.integrationRequirements}</td>
                    <td className={tdWrapClass}>{row.performanceExpectations}</td>
                    <td className={tdWrapClass}>{row.benchmarkingSummary}</td>
                    <td className={tdWrapClass}>{row.additionalNotes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-4 flex gap-4 text-xs text-gray-500">
        <span>Showing {activeProposition === 1 ? filterBySearch(prop1Data).length : activeProposition === 2 ? filterBySearch(prop2Data).length : filterBySearch(prop3Data).length} of 15 customers</span>
        <span>|</span>
        <span>Proposition {activeProposition}: {activeProposition === 1 ? '13 columns' : activeProposition === 2 ? '16 columns' : '26 columns'}</span>
      </div>
    </div>
  )
}

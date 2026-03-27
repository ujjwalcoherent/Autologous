'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CustomerData {
  // Customer Information
  sNo: number
  customerName: string
  businessOverview: string
  industryVertical: string
  totalAnnualRevenue: string
  primaryFocusAreas: string
  ownershipType: string
  // Contact Details
  keyContactPerson: string
  designation: string
  emailAddress: string
  phoneNumber: string
  linkedInProfile: string
  websiteUrl: string
  // Professional Drivers (Proposition 2+)
  primaryMotivation: string
  keyPainPoints: string
  upcomingTriggers: string
  // Purchasing Behaviour Metrics (Proposition 3)
  budgetOwnership: string
  procurementModel: string
  preferredEngagement: string
  contractPreference: string
  // Solution Requirements (Proposition 3)
  preferredSolutionType: string
  preferredDeployment: string
  integrationRequirements: string
  performanceExpectations: string
  // CMI Insights (Proposition 3)
  benchmarkingSummary: string
  additionalNotes: string
}

// Sample data for Cable Connectors Market
const sampleCustomerData: CustomerData[] = [
  {
    sNo: 1,
    customerName: 'TE Connectivity - Automotive Division',
    businessOverview: 'Global leader in connector design and manufacturing, serving automotive OEMs with high-reliability interconnect solutions',
    industryVertical: 'Automotive',
    totalAnnualRevenue: '$16,000M',
    primaryFocusAreas: 'Design & Engineering, High-Speed/Data Connectors',
    ownershipType: 'Public',
    keyContactPerson: 'James Richardson',
    designation: 'VP, Automotive Engineering',
    emailAddress: 'j.richardson@te.com',
    phoneNumber: '+1-610-893-4500',
    linkedInProfile: 'linkedin.com/in/james-richardson-te',
    websiteUrl: 'www.te.com',
    primaryMotivation: 'High-speed data transmission, reliability',
    keyPainPoints: 'Signal loss at high frequencies, miniaturization challenges',
    upcomingTriggers: 'EV expansion, autonomous driving systems',
    budgetOwnership: 'Engineering',
    procurementModel: 'Direct sourcing from manufacturers',
    preferredEngagement: 'Design partner',
    contractPreference: 'Long-term supply agreements',
    preferredSolutionType: 'Customized connectors',
    preferredDeployment: 'Embedded within equipment',
    integrationRequirements: 'Compatibility with automotive ECUs, compliance with USCAR standards',
    performanceExpectations: 'High data rates, thermal resistance, vibration durability',
    benchmarkingSummary: 'High potential - Strategic account',
    additionalNotes: 'Priority target for Q2 outreach'
  },
  {
    sNo: 2,
    customerName: 'Amphenol - Data Center Solutions',
    businessOverview: 'Major connector manufacturer specializing in high-speed data center interconnects and server backplane solutions',
    industryVertical: 'Data Centers',
    totalAnnualRevenue: '$12,500M',
    primaryFocusAreas: 'High-Speed/Data Connectors, Testing & Validation',
    ownershipType: 'Public',
    keyContactPerson: 'Sarah Mitchell',
    designation: 'Director of Data Center Products',
    emailAddress: 's.mitchell@amphenol.com',
    phoneNumber: '+1-203-265-8900',
    linkedInProfile: 'linkedin.com/in/sarah-mitchell-amphenol',
    websiteUrl: 'www.amphenol.com',
    primaryMotivation: 'High-speed data transmission, compliance with standards',
    keyPainPoints: 'Connector durability, supply chain disruptions',
    upcomingTriggers: 'Data center upgrades, AI infrastructure buildout',
    budgetOwnership: 'R&D',
    procurementModel: 'OEM partnerships',
    preferredEngagement: 'Solution provider',
    contractPreference: 'Volume-based pricing',
    preferredSolutionType: 'High-speed connectors',
    preferredDeployment: 'Modular integration',
    integrationRequirements: 'PCB compatibility, compliance with IEEE standards',
    performanceExpectations: 'Low signal loss, high data rates (112G PAM4)',
    benchmarkingSummary: 'High potential - Large fleet',
    additionalNotes: 'Follow-up scheduled post-OFC conference'
  },
  {
    sNo: 3,
    customerName: 'Molex - Industrial Automation',
    businessOverview: 'Leading provider of connectors for industrial automation, offering ruggedized solutions for factory environments',
    industryVertical: 'Industrial',
    totalAnnualRevenue: '$8,200M',
    primaryFocusAreas: 'Manufacturing & Assembly, Materials & Plating',
    ownershipType: 'Private',
    keyContactPerson: 'Michael Chen',
    designation: 'Head of Industrial Solutions',
    emailAddress: 'm.chen@molex.com',
    phoneNumber: '+1-630-969-4550',
    linkedInProfile: 'linkedin.com/in/michael-chen-molex',
    websiteUrl: 'www.molex.com',
    primaryMotivation: 'Reliability, cost optimization',
    keyPainPoints: 'Compatibility issues, cost pressures',
    upcomingTriggers: 'Industrial automation, smart factory upgrades',
    budgetOwnership: 'Operations',
    procurementModel: 'Hybrid sourcing',
    preferredEngagement: 'Full-system integrator',
    contractPreference: 'Annual contracts',
    preferredSolutionType: 'Ruggedized connectors',
    preferredDeployment: 'Retrofit applications',
    integrationRequirements: 'Compliance with IEC 61076, interoperability with fieldbus systems',
    performanceExpectations: 'Durability, thermal resistance, IP67 rating',
    benchmarkingSummary: 'High potential - Premium segment',
    additionalNotes: 'RFP expected in next quarter'
  },
  {
    sNo: 4,
    customerName: 'Smiths Interconnect - Aerospace',
    businessOverview: 'Specialist in high-reliability connectors for aerospace and defense applications, MIL-spec certified',
    industryVertical: 'Aerospace & Defense',
    totalAnnualRevenue: '$3,100M',
    primaryFocusAreas: 'RF & Fiber Optic Connectors, Testing & Validation',
    ownershipType: 'Public',
    keyContactPerson: 'Emily Thompson',
    designation: 'VP, Aerospace Programs',
    emailAddress: 'e.thompson@smithsinterconnect.com',
    phoneNumber: '+44-20-8457-8100',
    linkedInProfile: 'linkedin.com/in/emily-thompson-smiths',
    websiteUrl: 'www.smithsinterconnect.com',
    primaryMotivation: 'Compliance with standards, reliability',
    keyPainPoints: 'Supply chain disruptions, miniaturization challenges',
    upcomingTriggers: 'Aerospace modernization, satellite communication expansion',
    budgetOwnership: 'Procurement',
    procurementModel: 'Direct sourcing from manufacturers',
    preferredEngagement: 'Component supplier',
    contractPreference: 'Project-based sourcing',
    preferredSolutionType: 'Ruggedized connectors',
    preferredDeployment: 'Embedded within equipment',
    integrationRequirements: 'Compliance with MIL-DTL-38999, DO-160 environmental standards',
    performanceExpectations: 'Extreme temperature resistance, EMI shielding, high reliability',
    benchmarkingSummary: 'High potential - Strategic',
    additionalNotes: 'Currently evaluating 3 connector suppliers'
  },
  {
    sNo: 5,
    customerName: 'Hirose Electric - Consumer Electronics',
    businessOverview: 'Japanese connector manufacturer focused on ultra-compact connectors for consumer electronics and mobile devices',
    industryVertical: 'Consumer Electronics',
    totalAnnualRevenue: '$1,800M',
    primaryFocusAreas: 'Design & Engineering, Manufacturing & Assembly',
    ownershipType: 'Public',
    keyContactPerson: 'David Kowalski',
    designation: 'Director of Product Engineering',
    emailAddress: 'd.kowalski@hirose.com',
    phoneNumber: '+81-3-5765-1111',
    linkedInProfile: 'linkedin.com/in/david-kowalski-hirose',
    websiteUrl: 'www.hirose.com',
    primaryMotivation: 'Miniaturization, cost optimization',
    keyPainPoints: 'Miniaturization challenges, cost pressures',
    upcomingTriggers: '5G rollout, wearable device expansion',
    budgetOwnership: 'IT Infrastructure',
    procurementModel: 'Distributor-led procurement',
    preferredEngagement: 'Component supplier',
    contractPreference: 'Volume-based pricing',
    preferredSolutionType: 'Standard connectors',
    preferredDeployment: 'Embedded within equipment',
    integrationRequirements: 'Compatibility with PCBs, USB-C/Thunderbolt standards',
    performanceExpectations: 'Low signal loss, compact form factor, compliance with safety standards',
    benchmarkingSummary: 'High potential - Growing segment',
    additionalNotes: 'Strong fit for premium tier'
  }
]

interface PrepositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Preposition({ title, isOpen, onToggle, children }: PrepositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openPreposition, setOpenPreposition] = useState<number | null>(1)

  const togglePreposition = (num: number) => {
    setOpenPreposition(openPreposition === num ? null : num)
  }

  const thSub = "bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black"
  const thContact = "bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap"
  const tdCell = "border border-gray-300 px-3 py-2 text-sm text-black"
  const tdLink = "border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline"

  // Proposition 1 Table - Customer Information + Contact Details
  const renderPreposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className={`${thSub} min-w-[60px]`}>S.No.</th>
            <th className={`${thSub} min-w-[180px]`}>Customer Name / Company Name</th>
            <th className={`${thSub} min-w-[200px]`}>
              <div>Business Overview</div>
              <div className="font-normal text-[10px] text-gray-600">(Scale of Operations, Role in Cable Connector Ecosystem, Geographic Presence)</div>
            </th>
            <th className={`${thSub} min-w-[150px]`}>
              <div>Industry Vertical</div>
              <div className="font-normal text-[10px] text-gray-600">(Automotive, Telecom, Data Centers, Industrial, Aerospace & Defense, Energy, Consumer Electronics, Healthcare)</div>
            </th>
            <th className={`${thSub} min-w-[130px]`}>Total Annual Revenue (US$ Million)</th>
            <th className={`${thSub} min-w-[200px]`}>
              <div>Primary Cable Connector Focus Areas</div>
              <div className="font-normal text-[10px] text-gray-600">(Design & Engineering, Materials & Plating, Manufacturing & Assembly, High-Speed/Data Connectors, RF & Fiber Optic Connectors, Testing & Validation)</div>
            </th>
            <th className={`${thSub} min-w-[130px]`}>
              <div>Ownership Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Public / Private / Partnership)</div>
            </th>
            <th className={`${thContact} min-w-[130px]`}>Key Contact Person</th>
            <th className={`${thContact} min-w-[150px]`}>Designation / Role</th>
            <th className={`${thContact} min-w-[150px]`}>Email Address</th>
            <th className={`${thContact} min-w-[140px]`}>Phone / WhatsApp Number</th>
            <th className={`${thContact} min-w-[150px]`}>LinkedIn Profile</th>
            <th className={`${thContact} min-w-[130px]`}>Website URL</th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className={`${tdCell} text-center`}>{customer.sNo}</td>
              <td className={tdCell}>{customer.customerName}</td>
              <td className={tdCell}>{customer.businessOverview}</td>
              <td className={tdCell}>{customer.industryVertical}</td>
              <td className={tdCell}>{customer.totalAnnualRevenue}</td>
              <td className={tdCell}>{customer.primaryFocusAreas}</td>
              <td className={tdCell}>{customer.ownershipType}</td>
              <td className={tdCell}>{customer.keyContactPerson}</td>
              <td className={tdCell}>{customer.designation}</td>
              <td className={tdLink}>
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className={tdCell}>{customer.phoneNumber}</td>
              <td className={tdLink}>
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className={tdLink}>
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 2 Table - adds Professional Drivers
  const renderPreposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Professional Drivers
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className={`${thSub} min-w-[60px]`}>S.No.</th>
            <th className={`${thSub} min-w-[180px]`}>Customer Name / Company Name</th>
            <th className={`${thSub} min-w-[200px]`}>
              <div>Business Overview</div>
              <div className="font-normal text-[10px] text-gray-600">(Scale of Operations, Role in Cable Connector Ecosystem, Geographic Presence)</div>
            </th>
            <th className={`${thSub} min-w-[150px]`}>
              <div>Industry Vertical</div>
              <div className="font-normal text-[10px] text-gray-600">(Automotive, Telecom, Data Centers, Industrial, Aerospace & Defense, Energy, Consumer Electronics, Healthcare)</div>
            </th>
            <th className={`${thSub} min-w-[130px]`}>Total Annual Revenue (US$ Million)</th>
            <th className={`${thSub} min-w-[200px]`}>
              <div>Primary Cable Connector Focus Areas</div>
              <div className="font-normal text-[10px] text-gray-600">(Design & Engineering, Materials & Plating, Manufacturing & Assembly, High-Speed/Data Connectors, RF & Fiber Optic Connectors, Testing & Validation)</div>
            </th>
            <th className={`${thSub} min-w-[130px]`}>
              <div>Ownership Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Public / Private / Partnership)</div>
            </th>
            <th className={`${thContact} min-w-[130px]`}>Key Contact Person</th>
            <th className={`${thContact} min-w-[150px]`}>Designation / Role</th>
            <th className={`${thContact} min-w-[150px]`}>Email Address</th>
            <th className={`${thContact} min-w-[140px]`}>Phone / WhatsApp Number</th>
            <th className={`${thContact} min-w-[150px]`}>LinkedIn Profile</th>
            <th className={`${thContact} min-w-[130px]`}>Website URL</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Primary Motivation for Connector Procurement</div>
              <div className="font-normal text-[10px] text-gray-600">(High-speed data transmission, reliability, miniaturization, cost optimization, compliance with standards)</div>
            </th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Pain Points</div>
              <div className="font-normal text-[10px] text-gray-600">(Signal loss, connector durability, miniaturization challenges, supply chain disruptions, compatibility issues, cost pressures)</div>
            </th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Upcoming Triggers and Initiatives</div>
              <div className="font-normal text-[10px] text-gray-600">(5G rollout, EV expansion, data center upgrades, industrial automation, aerospace modernization, renewable energy projects)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className={`${tdCell} text-center`}>{customer.sNo}</td>
              <td className={tdCell}>{customer.customerName}</td>
              <td className={tdCell}>{customer.businessOverview}</td>
              <td className={tdCell}>{customer.industryVertical}</td>
              <td className={tdCell}>{customer.totalAnnualRevenue}</td>
              <td className={tdCell}>{customer.primaryFocusAreas}</td>
              <td className={tdCell}>{customer.ownershipType}</td>
              <td className={tdCell}>{customer.keyContactPerson}</td>
              <td className={tdCell}>{customer.designation}</td>
              <td className={tdLink}>
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className={tdCell}>{customer.phoneNumber}</td>
              <td className={tdLink}>
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className={tdLink}>
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className={tdCell}>{customer.primaryMotivation}</td>
              <td className={tdCell}>{customer.keyPainPoints}</td>
              <td className={tdCell}>{customer.upcomingTriggers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 3 Table - adds Purchasing Behaviour, Solution Requirements, CMI Insights
  const renderPreposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Professional Drivers
            </th>
            <th colSpan={4} className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Purchasing Behaviour Metrics
            </th>
            <th colSpan={4} className="bg-[#87CEAB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Solution Requirements
            </th>
            <th colSpan={2} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className={`${thSub} min-w-[60px]`}>S.No.</th>
            <th className={`${thSub} min-w-[180px]`}>Customer Name / Company Name</th>
            <th className={`${thSub} min-w-[200px]`}>
              <div>Business Overview</div>
              <div className="font-normal text-[10px] text-gray-600">(Scale of Operations, Role in Cable Connector Ecosystem, Geographic Presence)</div>
            </th>
            <th className={`${thSub} min-w-[150px]`}>
              <div>Industry Vertical</div>
              <div className="font-normal text-[10px] text-gray-600">(Automotive, Telecom, Data Centers, Industrial, Aerospace & Defense, Energy, Consumer Electronics, Healthcare)</div>
            </th>
            <th className={`${thSub} min-w-[130px]`}>Total Annual Revenue (US$ Million)</th>
            <th className={`${thSub} min-w-[200px]`}>
              <div>Primary Cable Connector Focus Areas</div>
              <div className="font-normal text-[10px] text-gray-600">(Design & Engineering, Materials & Plating, Manufacturing & Assembly, High-Speed/Data Connectors, RF & Fiber Optic Connectors, Testing & Validation)</div>
            </th>
            <th className={`${thSub} min-w-[130px]`}>
              <div>Ownership Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Public / Private / Partnership)</div>
            </th>
            <th className={`${thContact} min-w-[130px]`}>Key Contact Person</th>
            <th className={`${thContact} min-w-[150px]`}>Designation / Role</th>
            <th className={`${thContact} min-w-[150px]`}>Email Address</th>
            <th className={`${thContact} min-w-[140px]`}>Phone / WhatsApp Number</th>
            <th className={`${thContact} min-w-[150px]`}>LinkedIn Profile</th>
            <th className={`${thContact} min-w-[130px]`}>Website URL</th>
            {/* Professional Drivers */}
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Primary Motivation for Connector Procurement</div>
              <div className="font-normal text-[10px] text-gray-600">(High-speed data transmission, reliability, miniaturization, cost optimization, compliance with standards)</div>
            </th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Key Pain Points</div>
              <div className="font-normal text-[10px] text-gray-600">(Signal loss, connector durability, miniaturization challenges, supply chain disruptions, compatibility issues, cost pressures)</div>
            </th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Upcoming Triggers and Initiatives</div>
              <div className="font-normal text-[10px] text-gray-600">(5G rollout, EV expansion, data center upgrades, industrial automation, aerospace modernization, renewable energy projects)</div>
            </th>
            {/* Purchasing Behaviour Metrics */}
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Budget Ownership</div>
              <div className="font-normal text-[10px] text-gray-600">(Engineering, Procurement, R&D, Operations, IT Infrastructure)</div>
            </th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Procurement Model</div>
              <div className="font-normal text-[10px] text-gray-600">(Direct sourcing, distributor-led, OEM partnerships, hybrid sourcing)</div>
            </th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Preferred Engagement Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Component supplier, solution provider, design partner, full-system integrator)</div>
            </th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Contract Preference</div>
              <div className="font-normal text-[10px] text-gray-600">(Long-term supply agreements, annual contracts, volume-based pricing, project-based sourcing)</div>
            </th>
            {/* Solution Requirements */}
            <th className="bg-[#A8D5BA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Preferred Solution Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Standard, customized, high-speed, ruggedized, fiber optic solutions)</div>
            </th>
            <th className="bg-[#A8D5BA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Preferred Deployment Model</div>
              <div className="font-normal text-[10px] text-gray-600">(Embedded within equipment, modular integration, retrofit applications)</div>
            </th>
            <th className="bg-[#A8D5BA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Integration Requirements</div>
              <div className="font-normal text-[10px] text-gray-600">(Compatibility with cables, PCBs, systems, compliance with IEC/ISO standards)</div>
            </th>
            <th className="bg-[#A8D5BA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Performance Expectations</div>
              <div className="font-normal text-[10px] text-gray-600">(High data rates, low signal loss, durability, thermal resistance, compliance with safety standards)</div>
            </th>
            {/* CMI Insights */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Customer Benchmarking Summary</div>
              <div className="font-normal text-[10px] text-gray-600">(Potential Customers)</div>
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              Additional Comments / Notes By CMI Team
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className={`${tdCell} text-center`}>{customer.sNo}</td>
              <td className={tdCell}>{customer.customerName}</td>
              <td className={tdCell}>{customer.businessOverview}</td>
              <td className={tdCell}>{customer.industryVertical}</td>
              <td className={tdCell}>{customer.totalAnnualRevenue}</td>
              <td className={tdCell}>{customer.primaryFocusAreas}</td>
              <td className={tdCell}>{customer.ownershipType}</td>
              <td className={tdCell}>{customer.keyContactPerson}</td>
              <td className={tdCell}>{customer.designation}</td>
              <td className={tdLink}>
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className={tdCell}>{customer.phoneNumber}</td>
              <td className={tdLink}>
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className={tdLink}>
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className={tdCell}>{customer.primaryMotivation}</td>
              <td className={tdCell}>{customer.keyPainPoints}</td>
              <td className={tdCell}>{customer.upcomingTriggers}</td>
              <td className={tdCell}>{customer.budgetOwnership}</td>
              <td className={tdCell}>{customer.procurementModel}</td>
              <td className={tdCell}>{customer.preferredEngagement}</td>
              <td className={tdCell}>{customer.contractPreference}</td>
              <td className={tdCell}>{customer.preferredSolutionType}</td>
              <td className={tdCell}>{customer.preferredDeployment}</td>
              <td className={tdCell}>{customer.integrationRequirements}</td>
              <td className={tdCell}>{customer.performanceExpectations}</td>
              <td className={tdCell}>{customer.benchmarkingSummary}</td>
              <td className={tdCell}>{customer.additionalNotes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      <Preposition
        title="Proposition 1 - Standard"
        isOpen={openPreposition === 1}
        onToggle={() => togglePreposition(1)}
      >
        {renderPreposition1Table()}
      </Preposition>

      <Preposition
        title="Proposition 2 - Advance"
        isOpen={openPreposition === 2}
        onToggle={() => togglePreposition(2)}
      >
        {renderPreposition2Table()}
      </Preposition>

      <Preposition
        title="Proposition 3 - Premium"
        isOpen={openPreposition === 3}
        onToggle={() => togglePreposition(3)}
      >
        {renderPreposition3Table()}
      </Preposition>
    </div>
  )
}

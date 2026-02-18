
import React from 'react';
import { StateData, WorkCategory, TaskGuide } from './types';
import { 
  Home, 
  Zap, 
  Waves, 
  Tractor, 
  Settings, 
  Hammer, 
  ShieldAlert, 
  Tool 
} from 'lucide-react';

export const US_STATES: StateData[] = [
  {
    id: 'CA',
    name: 'California',
    license: {
      title: 'C-10 Electrical Contractor',
      handymanLimit: '$500 (labor + materials)',
      electricianTiers: ['Journeyman', 'Master', 'Residential Specialist'],
      kwLimit: 10,
      notes: 'Strict enforcement on residential solar and battery storage.'
    },
    specificCodes: ['Title 24 Compliance', 'CEC 2022']
  },
  {
    id: 'TX',
    name: 'Texas',
    license: {
      title: 'TDLR Electrical License',
      handymanLimit: 'Maintenance only, no new circuits',
      electricianTiers: ['Apprentice', 'Wireman', 'Journeyman', 'Master'],
      kwLimit: 12,
      notes: 'Residential Wireman can work on single/multi-family dwellings up to 4 stories.'
    },
    specificCodes: ['NEC 2023 Adoption', 'Local AHJ Amendments']
  },
  {
    id: 'FL',
    name: 'Florida',
    license: {
      title: 'Certified Electrical Contractor',
      handymanLimit: 'Non-structural repairs under $1000',
      electricianTiers: ['Residential', 'Unlimited'],
      kwLimit: 8,
      notes: 'Heavy focus on grounding for pool/coastal areas.'
    },
    specificCodes: ['Florida Building Code (Electrical)', 'NEC 2020']
  },
  {
    id: 'NY',
    name: 'New York',
    license: {
      title: 'Master Electrician (Local/County level)',
      handymanLimit: 'Varies by municipality',
      electricianTiers: ['Special Electrician', 'Master'],
      kwLimit: 5,
      notes: 'New York State does not have state-wide licensing; handled by cities/towns.'
    },
    specificCodes: ['NYCECC', 'Local County Codes']
  }
];

export const TASK_GUIDES: TaskGuide[] = [
  {
    title: 'Outlet Replacement & Box Mounting',
    category: WorkCategory.RESIDENTIAL,
    description: 'Replacing standard 15A/20A receptacles and securing wall boxes.',
    allowedLowTier: true,
    tools: ['Lineman Pliers', 'Voltage Tester', 'Wire Strippers', 'Impact Driver'],
    connections: ['Side wire', 'Back wire (clamp)', 'Push-in (NOT RECOMMENDED)'],
    requirements: ['Plastic or Metal Box securing', 'GFCI/AFCI as per NEC', 'Torque settings']
  },
  {
    title: 'Sub-Panel Installation (Barn/Outbuilding)',
    category: WorkCategory.AGRICULTURAL,
    description: 'Running feeder wires to secondary structures.',
    allowedLowTier: false,
    tools: ['Conduit Bender', 'Fish Tape', 'Torque Wrench', 'Hydraulic Crimper'],
    connections: ['Split-bolt', 'Mechanical Lug', 'Polaris Connectors'],
    requirements: ['Separate Ground/Neutral bar', '4-wire feeder', 'Proper Burial Depth']
  },
  {
    title: 'Pool Pump & Bond Bonding',
    category: WorkCategory.POOL_SPA,
    description: 'Equipotential bonding and pump circuit installation.',
    allowedLowTier: false,
    tools: ['Solid Copper #8 Wire', 'Grounding Clamps', 'Megohmmeter'],
    connections: ['Direct Burial Lug', 'Crimp Sleeve'],
    requirements: ['GFCI Protection mandatory', 'Continuous bonding loop', 'Timer/Control box sync']
  }
];

export const CATEGORY_ICONS: Record<WorkCategory, React.ReactNode> = {
  [WorkCategory.RESIDENTIAL]: <Home className="w-5 h-5" />,
  [WorkCategory.OUTDOOR]: <Zap className="w-5 h-5" />,
  [WorkCategory.POOL_SPA]: <Waves className="w-5 h-5" />,
  [WorkCategory.AGRICULTURAL]: <Tractor className="w-5 h-5" />,
  [WorkCategory.COMMERCIAL_LIGHT]: <Settings className="w-5 h-5" />,
};

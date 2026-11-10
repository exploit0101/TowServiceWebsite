import type { ServiceId } from './service-catalog';

/** Search previews describe the actual service and coverage without adding promises. */
export const serviceSeo = {
  'local-towing': {
    title: 'Car towing in Winnipeg',
    description: 'Car towing in Winnipeg for local breakdowns. Arrange a tow truck with suitable equipment, your destination and a clear quote confirmed before service.',
  },
  'heavy-duty-towing': {
    title: 'Heavy duty towing in Winnipeg',
    description: 'Heavy duty towing in Winnipeg. Describe your truck, load and location to check suitable partner capacity, equipment and a quote before dispatch.',
  },
  'motorcycle-towing': {
    title: 'Motorcycle towing in Winnipeg',
    description: 'Motorcycle towing in Winnipeg with suitable loading and securement checked first. Discuss your bike, pickup access, destination and a clear quote.',
  },
  'battery-boost': {
    title: 'Battery boost & jump start in Winnipeg',
    description: 'Battery boost and jump start help in Winnipeg. Describe your vehicle and no-start symptoms to check whether a boost is suitable and get a clear quote.',
  },
  'winch-out': {
    title: 'Winch-out service in Winnipeg',
    description: 'Winch-out help in Winnipeg for a vehicle stuck in snow or mud. A partner checks ground conditions, safe access and suitable equipment before accepting.',
  },
  'flat-tire': {
    title: 'Flat tire help in Winnipeg',
    description: 'Flat tire help in Winnipeg. Discuss tire damage and spare availability to arrange a suitable spare-wheel change or towing when a roadside change is unsafe.',
  },
  'flat-tire-help': {
    title: 'Roadside tire change in Winnipeg',
    description: 'Roadside tire change in Winnipeg using your existing, usable spare. Confirm safe access, wheel compatibility and pricing with the team before service.',
  },
  'lockout': {
    title: 'Car lockout service in Winnipeg',
    description: 'Car lockout help in Winnipeg for keys locked inside a vehicle. An independent partner checks ownership, access options and the quote before work starts.',
  },
  'fuel-delivery': {
    title: 'Fuel delivery in Winnipeg',
    description: 'Roadside fuel delivery in Winnipeg when your tank runs empty. Confirm the correct fuel type, quantity, delivery charge and fuel cost before accepting.',
  },
  'battery-replacement': {
    title: 'Car battery replacement in Winnipeg',
    description: 'Car battery replacement enquiries in Winnipeg. Check battery compatibility, supply, installation and the full quote with an independent service partner.',
  },
} satisfies Record<ServiceId, { title: string; description: string }>;

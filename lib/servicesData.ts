export interface ServiceDetail {
  slug: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  features: string[];
  benefits: string[];
}

export const servicesData: Record<string, ServiceDetail> = {
  "air-freight": {
    slug: "air-freight",
    name: "AIR FREIGHT",
    shortDesc: "Fast, secure, and dependable air cargo solutions for time-sensitive shipments.",
    fullDesc:
      "Fast, secure, and dependable air cargo solutions for time-sensitive shipments, supported by a global network of airline partners. Whether you need express door-to-door delivery, charter flights, or specialized temperature-controlled cargo space, Frexia Logistic ensures seamless routing and full visibility from origin to destination.",
    image: "/services/Air Freight.jpg",
    features: [
      "Priority express air freight & charter flight solutions",
      "Worldwide network of tier-one airline partners",
      "Full tracking & real-time milestone updates",
      "Dangerous goods, cold chain & AOG urgent cargo handling",
      "Door-to-airport and door-to-door express delivery",
    ],
    benefits: [
      "Rapid transit times for urgent supply chain needs",
      "Maximum cargo security and minimal handling risk",
      "Dedicated 24/7 air freight operations team",
    ],
  },
  "sea-freight": {
    slug: "sea-freight",
    name: "SEA FREIGHT",
    shortDesc: "Comprehensive ocean cargo import and export container shipping solutions.",
    fullDesc:
      "Comprehensive import and export solutions, Full Container Load (FCL), Less than Container Load (LCL), and specialized shipping services. We offer global ocean freight routing across major sea trade lanes with flexible schedules, competitive rates, and reliable vessel space commitments.",
    image: "/services/Sea Freight.jpg",
    features: [
      "Full Container Load (FCL) & Less than Container Load (LCL)",
      "Specialized cargo: Reefers, Flat Racks & Open Tops",
      "Breakbulk & project heavy-lift ocean shipping",
      "Port-to-port and door-to-door multimodal shipping",
      "Customs clearance & documentation support at all major ports",
    ],
    benefits: [
      "Highly cost-effective for large volume and heavy shipments",
      "Global coverage connecting every major continent and trade lane",
      "Flexible sailing schedules with leading ocean shipping lines",
    ],
  },
  "land-transport": {
    slug: "land-transport",
    name: "LAND TRANSPORT",
    shortDesc: "Reliable domestic and cross-border road freight transport logistics.",
    fullDesc:
      "Reliable domestic and cross-border road transport with flexible options to meet your unique logistics requirements. Our modern fleet of GPS-equipped trucks and trailers ensures safe, timely, and door-to-door delivery across regional transit corridors.",
    image: "/services/Land Transport.jpg",
    features: [
      "Full Truck Load (FTL) & Less than Truck Load (LTL) services",
      "Cross-border overland freight across regional trade corridors",
      "Temperature-controlled refrigerated trucks for perishable cargo",
      "Real-time GPS tracking and route optimization",
      "Heavy-haul, oversized, and specialized trailer transport",
    ],
    benefits: [
      "Seamless door-to-door delivery without intermediate unloading",
      "Flexible scheduling suited for urgent regional shipments",
      "High reliability with certified and safety-compliant drivers",
    ],
  },
  "customs-clearance": {
    slug: "customs-clearance",
    name: "CUSTOMS CLEARANCE",
    shortDesc: "Smooth, fast, and fully compliant customs brokerage & documentation.",
    fullDesc:
      "Smooth, fast, and hassle-free cargo clearance. Our team ensures full compliance with customs regulations and manages all required documentation, tariff classifications, duty calculations, and government permit approvals for your import and export shipments.",
    image: "/services/Customs Clearance.jpg",
    features: [
      "Complete import & export customs brokerage services",
      "Harmonized System (HS) code classification & duty estimation",
      "Document preparation: Bills of Lading, Certificates of Origin, Inspections",
      "Free zone clearance & transit cargo documentation",
      "Regulatory liaison with port, airport, and border authorities",
    ],
    benefits: [
      "Prevent expensive demurrage and port storage delays",
      "Ensure 100% compliance with international trade laws",
      "Transparent duty processing and hassle-free documentation",
    ],
  },
  "cross-trade": {
    slug: "cross-trade",
    name: "CROSS TRADE",
    shortDesc: "Seamless third-country trade logistics connecting international markets directly.",
    fullDesc:
      "We keep global trade moving with seamless cross trade cargo solutions. By connecting major international markets directly without routing through your home country, we deliver with speed, precision, and reliability without border limitations. Backed by a trusted global network and a commitment to excellence, we turn complex third-country logistics into simple, efficient solutions.",
    image: "/services/Cross Trade.jpg",
    features: [
      "Direct third-country origin to destination logistics routing",
      "Neutral bill of lading (Switch B/L) preparation for trade confidentiality",
      "Global carrier coordination across air, sea, and overland modes",
      "Multilingual international documentation management",
      "Dedicated single point of contact for global trade routing",
    ],
    benefits: [
      "Streamlined global supply chain reducing transit times & freight costs",
      "Protect commercial confidentiality between suppliers and end buyers",
      "Global network expertise managing multi-country regulations",
    ],
  },
};

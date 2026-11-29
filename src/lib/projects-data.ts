// Shared project data with full details for public display
export interface ProjectReview {
  id: string
  name: string
  role: string
  rating: number
  comment: string
  date: string
  avatar?: string
}

export interface ProjectMaterial {
  name: string
  quantity: string
  unit: string
  cost: number
}

export interface ProjectStage {
  name: string
  status: "completed" | "in-progress" | "pending"
  duration: string
  cost: number
}

export interface FeaturedProject {
  id: string
  title: string
  type: string
  status: "completed" | "ongoing"
  location: string
  area: string
  floors: number
  coverImage: string
  images: string[]
  description: string
  longDescription: string
  totalCost: number
  duration: string
  startDate: string
  endDate: string
  quality: string
  bedrooms?: number
  bathrooms?: number
  stages: ProjectStage[]
  materials: ProjectMaterial[]
  reviews: ProjectReview[]
  rating: number
  ratingCount: number
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "p1",
    title: "Banani Duplex Villa",
    type: "Duplex",
    status: "completed",
    location: "Banani, Dhaka",
    area: "3,200 sq ft",
    floors: 3,
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      "https://images.unsplash.com/photo-1600565753376-42b141487179?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800",
    ],
    description: "A modern 3-storey duplex villa with rooftop garden and premium finishes.",
    longDescription: "This stunning duplex villa in Banani features contemporary architecture with spacious living areas, premium quality construction, and a beautiful rooftop garden. The project was completed on time with full transparency throughout the construction process. The client, a probashi Bangladeshi, was able to track every stage remotely through our platform.",
    totalCost: 18500000,
    duration: "10 months",
    startDate: "Jan 2024",
    endDate: "Oct 2024",
    quality: "Premium",
    bedrooms: 5,
    bathrooms: 6,
    stages: [
      { name: "Land Preparation", status: "completed", duration: "10 days", cost: 500000 },
      { name: "Foundation", status: "completed", duration: "45 days", cost: 2680000 },
      { name: "Column & Beam", status: "completed", duration: "50 days", cost: 3200000 },
      { name: "Slab & Roof", status: "completed", duration: "30 days", cost: 2800000 },
      { name: "Brick Work", status: "completed", duration: "40 days", cost: 1800000 },
      { name: "Plaster & Paint", status: "completed", duration: "35 days", cost: 1500000 },
      { name: "Electrical & Plumbing", status: "completed", duration: "25 days", cost: 1500000 },
      { name: "Tiles & Finishing", status: "completed", duration: "30 days", cost: 2000000 },
      { name: "Handover", status: "completed", duration: "15 days", cost: 800000 },
    ],
    materials: [
      { name: "Holcim Cement 50kg", quantity: "1,200", unit: "bags", cost: 576000 },
      { name: "BSRM 60 Grade Rebar", quantity: "12", unit: "tons", cost: 984000 },
      { name: "First Class Red Brick", quantity: "85,000", unit: "pieces", cost: 1190000 },
      { name: "River Sand (Sylhet)", quantity: "1,500", unit: "cft", cost: 42000 },
      { name: 'Stone Chips 3/4"', quantity: "1,200", unit: "cft", cost: 114000 },
      { name: "Porcelain Tiles", quantity: "3,500", unit: "sq ft", cost: 1050000 },
      { name: "Asian Paints", quantity: "120", unit: "liters", cost: 360000 },
    ],
    reviews: [
      { id: "r1", name: "Rahim Uddin", role: "Homeowner", rating: 5, comment: "Excellent work! The team was professional and kept me updated throughout. As a probashi client, I could track everything remotely. Highly recommended!", date: "Oct 2024" },
      { id: "r2", name: "Fatema Khan", role: "Interior Designer", rating: 5, comment: "The construction quality is outstanding. The finishing work is precise and the materials used are top quality.", date: "Sep 2024" },
      { id: "r3", name: "Mohammed Ali", role: "Neighbor", rating: 4, comment: "Very well managed construction site. Minimal disruption to the neighborhood. The building looks beautiful.", date: "Aug 2024" },
    ],
    rating: 4.8,
    ratingCount: 24,
  },
  {
    id: "p2",
    title: "Gulshan Commercial Tower",
    type: "Commercial",
    status: "ongoing",
    location: "Gulshan 2, Dhaka",
    area: "12,000 sq ft",
    floors: 6,
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
    ],
    description: "A 6-storey modern commercial building with glass facade and underground parking.",
    longDescription: "This premium commercial tower in Gulshan 2 features a modern glass facade, underground parking for 30 vehicles, high-speed elevators, and state-of-the-art fire safety systems. The building is designed to meet international commercial standards with energy-efficient design and smart building technology.",
    totalCost: 42000000,
    duration: "18 months",
    startDate: "Mar 2024",
    endDate: "Aug 2025",
    quality: "Premium",
    stages: [
      { name: "Land Preparation", status: "completed", duration: "15 days", cost: 1500000 },
      { name: "Foundation (Piling)", status: "completed", duration: "60 days", cost: 6500000 },
      { name: "Structure (Ground-3rd Floor)", status: "completed", duration: "120 days", cost: 12000000 },
      { name: "Structure (4th-6th Floor)", status: "in-progress", duration: "90 days", cost: 8000000 },
      { name: "Glass Facade", status: "pending", duration: "45 days", cost: 5000000 },
      { name: "MEP Installation", status: "pending", duration: "60 days", cost: 4000000 },
      { name: "Interior Finishing", status: "pending", duration: "75 days", cost: 3500000 },
      { name: "Handover", status: "pending", duration: "30 days", cost: 1500000 },
    ],
    materials: [
      { name: "Holcim Cement 50kg", quantity: "3,500", unit: "bags", cost: 1680000 },
      { name: "BSRM 60 Grade Rebar", quantity: "45", unit: "tons", cost: 3690000 },
      { name: "Ready Mix Concrete", quantity: "1,200", unit: "cubic yards", cost: 4800000 },
      { name: "Structural Steel", quantity: "25", unit: "tons", cost: 1750000 },
      { name: "Glass Panels", quantity: "800", unit: "sq m", cost: 4000000 },
      { name: "Aluminum Sections", quantity: "1,200", unit: "meters", cost: 960000 },
    ],
    reviews: [
      { id: "r4", name: "Shafiq Ahmed", role: "Project Owner", rating: 5, comment: "The construction is progressing well and on schedule. The project management is excellent with regular updates.", date: "Nov 2024" },
      { id: "r5", name: "Nazrul Islam", role: "Architect", rating: 4, comment: "Good execution of the design. The structural quality is impressive.", date: "Oct 2024" },
    ],
    rating: 4.6,
    ratingCount: 12,
  },
  {
    id: "p3",
    title: "Uttara Family Home",
    type: "Residential",
    status: "completed",
    location: "Uttara, Dhaka",
    area: "2,200 sq ft",
    floors: 2,
    coverImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    ],
    description: "A cozy 2-storey family home with modern amenities and garden.",
    longDescription: "This beautiful family home in Uttara was designed for comfort and functionality. It features 4 bedrooms, 3 bathrooms, a modern kitchen, a spacious living room, and a garden. The construction used standard quality materials with attention to detail in every aspect. The project was completed within budget and ahead of schedule.",
    totalCost: 9500000,
    duration: "7 months",
    startDate: "Feb 2024",
    endDate: "Aug 2024",
    quality: "Standard",
    bedrooms: 4,
    bathrooms: 3,
    stages: [
      { name: "Land Preparation", status: "completed", duration: "7 days", cost: 200000 },
      { name: "Foundation", status: "completed", duration: "30 days", cost: 1500000 },
      { name: "Structure", status: "completed", duration: "45 days", cost: 2800000 },
      { name: "Walls & Roof", status: "completed", duration: "30 days", cost: 1500000 },
      { name: "Plaster & Paint", status: "completed", duration: "25 days", cost: 800000 },
      { name: "Electrical & Plumbing", status: "completed", duration: "20 days", cost: 900000 },
      { name: "Tiles & Finishing", status: "completed", duration: "25 days", cost: 1200000 },
      { name: "Handover", status: "completed", duration: "10 days", cost: 600000 },
    ],
    materials: [
      { name: "Shah Cement 50kg", quantity: "600", unit: "bags", cost: 276000 },
      { name: "BSRM Rebar 10mm", quantity: "5", unit: "tons", cost: 407500 },
      { name: "First Class Red Brick", quantity: "45,000", unit: "pieces", cost: 630000 },
      { name: "River Sand", quantity: "800", unit: "cft", cost: 22400 },
      { name: "Porcelain Tiles", quantity: "2,000", unit: "sq ft", cost: 640000 },
      { name: "Asian Paints", quantity: "60", unit: "liters", cost: 180000 },
    ],
    reviews: [
      { id: "r6", name: "Karim Sheikh", role: "Homeowner", rating: 5, comment: "My dream home became reality! The team was very cooperative and the quality is excellent. Thank you BuildHome BD!", date: "Aug 2024" },
      { id: "r7", name: "Salma Begum", role: "Homeowner's Wife", rating: 5, comment: "Beautiful home with great attention to detail. The kitchen and bathrooms are exactly as we wanted.", date: "Aug 2024" },
      { id: "r8", name: "Tariq Aziz", role: "Friend", rating: 4, comment: "Well-built house with good quality materials. The design is modern and practical.", date: "Jul 2024" },
    ],
    rating: 4.9,
    ratingCount: 18,
  },
]

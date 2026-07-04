import { ProjectItem, PersonItem, InvestigationItem, NewsItem } from '../types';

export const projectsData: ProjectItem[] = [
    {
        id: '1',
        title: 'The Petronas Twin Towers',
        image: 'https://ixdesign.studio/wp-content/uploads/2023/05/facade-modern-building-concept-with-glass-panels-with-straight-lines-by-day-copy-1.jpg',
        projectType: 'Commercial', service: 'Architecture', geography: 'Urban', innovation: 'Structural Engineering',
        location: 'Kuala Lumpur, Malaysia',
        description: [
            'A global landmark, the Petronas Twin Towers reflect a blend of high-tech structural glass and traditional Islamic motifs. The design features a sophisticated structural system of reinforced concrete, steel, and glass to manage tropical wind loads.',
            'Interior Design: Focuses on functional and aesthetically pleasing spaces, selecting materials and lighting that enhance the building’s grand aesthetic while adhering to strict safety codes.',
            'Specifications: Includes detailed floor plans based on the Rub el Hizb motif, a specific color palette representing unity, and the use of eco-friendly materials and energy-efficient lighting.',
            'Facilities: Offers world-class infrastructure including large-scale project management, 3D visualization for space planning, and specialized installation for high-standard finishes.',
            'Luxurious Facilities & Modern Design: Features holistic employee support sites, world-class infrastructure solutions, and a modern glass facade with straight-line biomorphic patterns.'
        ],
        gallery: [
            'https://ixdesign.studio/wp-content/uploads/2023/05/facade-modern-building-concept-with-glass-panels-with-curved-lines-by-day-1.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/facade-modern-building-concept-with-glass-panels-with-straight-lines-2-1024x588.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/facade-modern-building-concept-with-glass-panels-with-straight-lines-3-1.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/modern-architecture-urban-center.jpg'
        ]
    },
    {
        id: '2',
        title: 'Multi-Family Housing',
        image: 'https://ixdesign.studio/wp-content/uploads/2023/05/architecture-3d-rendering-illustration-modern-minimal-house-with-natural-landscape-6.jpg',
        projectType: 'Residential', service: 'Architecture', geography: 'Urban', innovation: 'Sustainable Community',
        location: 'New York, NY',
        description: [
            'This project redefines urban living today and tomorrow by maximizing density while maintaining resident quality of life through shared green spaces and modular construction.',
            'Interior Design: Collaborates with clients to create inviting, comfortable living environments that maximize the flow of interior spaces and utilize natural ventilation.',
            'Specifications: Detailed elevation drawings for wall and window placement to optimize daylighting, paired with high-quality sustainable wall finishes.',
            'Facilities: Provides full-service space planning, material sourcing from established vendors, and comprehensive project management from concept to installation.',
            'Luxurious Facilities & Modern Design: Includes modern urban center architecture and engineering disciplines that deliver sustainable, world-class housing solutions.'
        ],
        gallery: [
            'https://ixdesign.studio/wp-content/uploads/2023/05/wooden-surface-that-has-revolving-circular-pattern.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/luxury-residential-development-with-pool-generative-ai.jpg'
        ]
    },
    {
        id: '3',
        title: 'The Lighthouse',
        image: 'https://ixdesign.studio/wp-content/uploads/2023/05/daniel-stone-A4TtfFo_qRw-unsplash.jpg',
        projectType: 'Hospitality', service: 'Design', geography: 'Coastal', innovation: 'Biophilic Design',
        location: 'Miami, FL',
        description: [
            'A boutique coastal retreat designed to integrate with its beachfront environment, featuring a transparent facade that offers 360-degree ocean views.',
            'Interior Design: Emphasizes biophilic elements to connect guests with nature, using materials that withstand coastal humidity while providing a luxury aesthetic.',
            'Specifications: Storm-resistant structural materials and a lighting plan designed to make the building appear as a literal beacon at night.',
            'Facilities: High-end design consultations, realistic 3D renderings for client visualization, and specialized finishing services for luxury hospitality.',
            'Luxurious Facilities & Modern Design: Incorporates unique combinations of engineering and design to provide a "beacon" effect and world-class guest infrastructure.'
        ],
        gallery: [
            'https://ixdesign.studio/wp-content/uploads/2023/05/daniel-stone-Gr_T35LcMoI-unsplash.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/messeplatz-cloudy-sky-basel-switzerland-1300x1300.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/home-year-winner-is-market.jpg'
        ]
    },
    {
        id: '4',
        title: 'The Arches',
        image: 'https://ixdesign.studio/wp-content/uploads/2023/05/architectural-3d-rendering-illustration-modern-minimal-house-with-natural-landscape.jpg',
        projectType: 'Civic', service: 'Public Space', geography: 'Urban', innovation: 'Parametric Geometry',
        location: 'London, UK',
        description: [
            'A transit hub and public installation using dramatic parametric archways to define gathering spaces, bridging historic and modern commercial districts.',
            'Interior Design: Focuses on the "serendipitous interaction" of the public, using lighting design to guide movement through the grand arched corridors.',
            'Specifications: Parametric geometric models used for structural precision, combined with durable civic-grade materials and flooring.',
            'Facilities: Large-scale urban space planning, project management for public infrastructure, and 3D modeling for complex geometric visualization.',
            'Luxurious Facilities & Modern Design: Features iconic geometry and structural engineering that creates a grand sense of arrival in an urban landscape.'
        ],
        gallery: [
            'https://ixdesign.studio/wp-content/uploads/2023/05/3d-render-abstract-deatailed-shape-dynamic-futuristic-background.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/3d-rendering-modern-building-with-clear-sky-1300x1080.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/oculus-building-2.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/simone-hutsch-xlGKy9UokjQ-unsplash-1.jpg'
        ]
    },
    {
        id: '5',
        title: 'Riverside Residence',
        image: 'https://ixdesign.studio/wp-content/uploads/2023/05/low-angle-red-geometrical-structure-blue-sky.jpg',
        projectType: 'Residential', service: 'Interior Design', geography: 'Rural', innovation: 'Waterfront Integration',
        location: 'Austin, TX',
        description: [
            'A private residence along the Colorado River featuring cantilevered decks and glass walls that offer a seamless transition between indoor and outdoor life.',
            'Interior Design: Uses natural stone and timber finishes to echo the surrounding landscape, creating a warm and grounded interior environment.',
            'Specifications: High-performance envelope specifications to manage riverside humidity and specialized foundation engineering for waterfront stability.',
            'Facilities: Personal design consultations, material selection focused on natural textures, and meticulous installation standards for luxury finishes.',
            'Luxurious Facilities & Modern Design: Includes minimal house design with natural landscape integration and world-class residential engineering.'
        ],
        gallery: [
            'https://ixdesign.studio/wp-content/uploads/2023/05/architecture-3d-rendering-illustration-minimal-house-with-lights-stairs-sunset-1.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/architecture-3d-rendering-illustration-modern-minimal-house-with-natural-landscape-1-1300x1080.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/architectural-3d-rendering-illustration-modern-minimal-house-with-natural-landscape-978x550.jpg'
        ]
    },
    {
        id: '6',
        title: 'Dream House',
        image: 'https://ixdesign.studio/wp-content/uploads/2023/05/joel-filipe-PkE6yQwE-6Y-unsplash.jpg',
        projectType: 'Residential', service: 'Full Service', geography: 'Suburban', innovation: 'Smart Home Tech',
        location: 'Los Angeles, CA',
        description: [
            'A bespoke luxury home designed with passion, integrating smart home technology, a private cinema, and rooftop gardens.',
            'Interior Design: Creates highly personalized "lifestyle neighborhoods" within the home, utilizing a minimalist palette to highlight personal art collections.',
            'Specifications: Detailed plans for integrated automation, eco-friendly material selection for sustainability, and custom furniture placement.',
            'Facilities: Comprehensive "turn-key" project management, 3D visualization of the "dream" concept, and high-standard finishing for luxury living.',
            'Luxurious Facilities & Modern Design: Offers a unique combination of passion-driven design, smart infrastructure, and timeless innovative aesthetics.'
        ],
        gallery: [
            'https://ixdesign.studio/wp-content/uploads/2023/05/3d-render-abstract-deatailed-shape-dynamic-futuristic-background.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/messeplatz-cloudy-sky-basel-switzerland-1300x1300.jpg',
            'https://ixdesign.studio/wp-content/uploads/2023/05/oculus-building-2.jpg'
        ]
    }
];

export const peopleData: PersonItem[] = [
    {
        id: 'p1', name: 'Ted Flato', title: 'FAIA / Partner', roleCategory: 'Partners', discipline: 'Architecture', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80', email: 'tflato@lakeflato.com',
        bio: ['Since co-founding Lake|Flato in 1984, Ted Flato has established a reputation for straightforward regional designs that leverage each project\'s unique relationship to the environment. His focus on sustainable architecture has guided the firm’s commitment to designing buildings that sit lightly on the earth.', 'Ted\'s work spans across a variety of scales and types, but always maintains a deep respect for place and community.'],
        relatedProjects: ['5', '11', '13']
    },
    {
        id: 'p2', name: 'David Lake', title: 'FAIA / Partner', roleCategory: 'Partners', discipline: 'Urban Design & Planning', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80', email: 'dlake@lakeflato.com',
        bio: ['David Lake believes that architecture should be rooted in its particular place, responding in a meaningful way to the natural or built environment. As co-founder, he has been instrumental in the firm’s master planning, civic, and urban design projects.', 'His vision involves creating cohesive, pedestrian-oriented developments that foster healthy social environments.'],
        relatedProjects: ['9', '3', '14']
    },
    { id: 'p3', name: 'Bob Harris', title: 'FAIA, LEED Fellow / Partner', roleCategory: 'Partners', discipline: 'Sustainability', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80', email: 'bharris@lakeflato.com', bio: ['Bob is a passionate advocate for environmental stewardship.'], relatedProjects: ['4', '12'] },
    { id: 'p4', name: 'Greg Papay', title: 'FAIA / Partner', roleCategory: 'Partners', discipline: 'Architecture', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80', email: 'gpapay@lakeflato.com', bio: ['Greg’s leadership has shaped the firm’s higher education portfolio.'], relatedProjects: ['1', '7'] },
    { id: 'p5', name: 'Ashley Heeren', title: 'AIA, LEED AP / Principal', roleCategory: 'Principals', discipline: 'Architecture', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80', email: 'aheeren@lakeflato.com', bio: ['Ashley focuses on creating enriching civic spaces.'], relatedProjects: ['6', '10'] },
    { id: 'p6', name: 'Brian Korte', title: 'FAIA / Principal', roleCategory: 'Principals', discipline: 'Architecture', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80', email: 'bkorte@lakeflato.com', bio: ['Brian is deeply involved in meticulous, site-specific residential work.'], relatedProjects: ['8'] },
    { id: 'p7', name: 'Laura Kaupp', title: 'AIA, WELL AP / Associate Principal', roleCategory: 'Associate Principals', discipline: 'Interiors', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80', email: 'lkaupp@lakeflato.com', bio: ['Laura integrates health and wellness into every interior environment.'], relatedProjects: ['2', '16'] },
    { id: 'p8', name: 'Sara E. Flowers', title: 'AIA / Associate', roleCategory: 'Associates', discipline: 'Architecture', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80', email: 'sflowers@lakeflato.com', bio: ['Sara brings a rigorous design approach to cultural and educational projects.'], relatedProjects: ['15'] },
    { id: 'p9', name: 'James Martin', title: 'Associate', roleCategory: 'Associates', discipline: 'Architecture', image: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=800&q=80', email: 'jmartin@lakeflato.com', bio: ['James excels in solving complex design challenges.'], relatedProjects: ['1'] },
    { id: 'p10', name: 'Olivia Taylor', title: 'Interior Designer', roleCategory: 'Staff', discipline: 'Interiors', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80', email: 'otaylor@lakeflato.com', bio: ['Olivia creates vibrant, textured interior spaces.'], relatedProjects: ['2'] },
];

export const investigationsData: InvestigationItem[] = [
    {
        id: 'inv1',
        title: 'Investigation: Neuroscience & Architecture',
        date: 'March 10, 2026',
        image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1200&q=80',
        content: [
            'How does the built environment affect our brains? This investigation delves into the intersection of neuroscience and architecture, exploring how spatial design, lighting, and acoustics impact cognitive function and emotional well-being.',
            'Through a series of post-occupancy evaluations and biological monitoring, we aim to establish a framework for "neuro-inclusive" design that supports diverse neurological needs.',
            'By translating complex neurological data into actionable design guidelines, we can create spaces that reduce stress, improve focus, and foster a deeper sense of belonging for all occupants.'
        ]
    },
    {
        id: 'inv2',
        title: 'Investigation: Designing for a Changing Climate',
        date: 'February 22, 2026',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
        content: [
            'As extreme weather events become more frequent, our buildings must adapt. This research focuses on resilient design strategies that can withstand elevated temperatures, increased flooding, and severe storms.',
            'By analyzing climate projection models, we are developing a new set of baseline design standards for projects in vulnerable coastal and urban environments.'
        ]
    },
    {
        id: 'inv3',
        title: 'Investigation: Embodied Carbon & Materials',
        date: 'January 15, 2026',
        image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80',
        content: [
            'Operational carbon is only half the story. This study examines the lifecycle embodied carbon of common building materials, comparing traditional concrete and steel with mass timber and low-carbon alternatives.',
            'Our findings have led to a firm-wide initiative to track embodied carbon on 100% of our new construction projects.'
        ]
    },
    {
        id: 'inv4',
        title: 'Investigation: Solar Tracking Optimization',
        date: 'November 05, 2025',
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
        content: [
            'Maximizing solar gain in winter while minimizing it in summer is a core tenet of passive design. We utilized advanced parametric modeling to optimize kinetic solar tracking systems for residential applications.',
            'The result is a proposed system that increases energy efficiency by 24% compared to static photovoltaic arrays.'
        ]
    }
];

export const newsData: NewsItem[] = [
    {
        id: 'n1',
        title: "iXDesign Studio Grows Footprint with Northwest Regional Office in Portland",
        category: "News",
        date: "February 15, 2026",
        image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80",
        aspect: "aspect-[4/3]",
        content: [
            "We are thrilled to announce the opening of our newest regional office in Portland, Oregon. This strategic expansion reflects our deepening commitment to sustainable design and our growing portfolio of work in the Pacific Northwest.",
            "The Portland studio will serve as a hub for collaborative design, allowing our teams to engage more directly with the unique environmental and cultural context of the region. Led by Partner Bob Harris and Associate Principal Laura Kaupp, the new office will initially focus on higher education, civic spaces, and mass timber innovations.",
            "“The Pacific Northwest has a rich tradition of environmental stewardship and a deep appreciation for craft and materiality,” said Bob Harris. “We are excited to contribute to that legacy and to learn from the incredible talent and innovation present in Portland’s design community.”"
        ]
    },
    {
        id: 'n2',
        title: "The Architect's Newspaper: “This Building's Fire”",
        category: "Press",
        date: "January 28, 2026",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
        aspect: "aspect-square",
        content: [
            "The Architect's Newspaper recently featured our design for the newly completed Trinity School Lower Campus, highlighting the project's integration of outdoor learning spaces and biophilic design principles.",
            "The article notes how the architecture itself serves as a teaching tool, with exposed structural systems and visible rainwater collection demonstrating environmental concepts to the young students.",
            "“It’s not just a building; it’s an ecosystem,” the review states. “Lake|Flato has managed to create an environment where the boundaries between the classroom and the natural world are entirely porous.”"
        ]
    },
    {
        id: 'n3',
        title: "Vogue: Hotel Saint Augustine",
        category: "Press",
        date: "January 10, 2026",
        image: "https://images.unsplash.com/photo-1600607688969-a5bfcd64bd0b?auto=format&fit=crop&w=800&q=80",
        aspect: "aspect-[3/4]",
        content: [
            "Vogue has named Hotel Saint Augustine to its prestigious 'Best New Hotels in the World' list for 2026. The review praises the project's delicate balance of historic preservation and modern luxury.",
            "Our interiors team worked closely with local artisans to source reclaimed materials and custom furnishings that reflect the deep cultural heritage of the surrounding neighborhood, creating an atmosphere that Vogue describes as “effortlessly authentic and profoundly restorative.”"
        ]
    },
    {
        id: 'n4',
        title: "Hotel Saint Augustine Awarded Michelin Key",
        category: "Awards",
        date: "December 05, 2025",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
        aspect: "aspect-[4/5]",
        content: [
            "We are honored to share that Hotel Saint Augustine has been awarded a Michelin Key, recognizing it as one of the most exceptional stays globally.",
            "The Michelin Guide highlighted the hotel’s sustainable operations, deeply rooted sense of place, and the seamless integration of its indoor and outdoor public spaces.",
            "This marks our third hospitality project to receive such distinguished international recognition, reinforcing our belief that true luxury is inseparable from environmental responsibility."
        ]
    },
    {
        id: 'n5',
        title: "Global Design News: Scottsdale Civic Center",
        category: "Press",
        date: "November 18, 2025",
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80",
        aspect: "aspect-[16/9]",
        content: [
            "Global Design News has published an in-depth exploration of the recently renovated Scottsdale Civic Center. The 22-acre urban park, master-planned and designed by Lake|Flato in collaboration with local landscape architects, has dramatically revitalized the downtown core.",
            "The article focuses on the project's sophisticated water management strategies and the use of expansive, shade-providing tensile structures that make the public space usable year-round, even in the intense Arizona heat."
        ]
    },
    {
        id: 'n6',
        title: "Dezeen: Cedar Park Public Library",
        category: "Press",
        date: "October 30, 2025",
        image: "https://images.unsplash.com/photo-1568205612837-017257d2310a?auto=format&fit=crop&w=800&q=80",
        aspect: "aspect-square",
        content: [
            "Dezeen’s latest feature showcases the Cedar Park Public Library, praising it as a paradigm shift in civic architecture. The mass timber structure is celebrated not only for its low embodied carbon but for the warm, inviting civic living room it creates for the community.",
            "“Libraries are no longer just repositories for books; they are the heartbeats of their communities,” the article asserts. “Lake|Flato’s design for Cedar Park perfectly encapsulates this evolution, offering spaces for quiet reflection alongside vibrant hubs for making, learning, and gathering.”"
        ]
    },
    {
        id: 'n7',
        title: "iXDesign Studio's San Antonio Office Achieves WELL Platinum",
        category: "Awards",
        date: "September 12, 2025",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        aspect: "aspect-[4/3]",
        content: [
            "Our San Antonio headquarters has officially achieved WELL Platinum Certification, the highest rating level recognized by the International WELL Building Institute.",
            "Following our recent renovation, we implemented comprehensive strategies focusing on air quality, thermal comfort, acoustic performance, and access to natural light.",
            "This certification is a testament to our core belief that the spaces we inhabit must actively support and regenerate human health."
        ]
    },
    {
        id: 'n8',
        title: "Fast Company: Marfa Ranch & Horizon House",
        category: "Press",
        date: "August 20, 2025",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        aspect: "aspect-[3/4]",
        content: [
            "Fast Company's design issue features a double-spread on two of our recent off-grid residential projects: Marfa Ranch and Horizon House.",
            "The piece explores how rigorous passive design, rammed earth construction, and robust solar arrays allow these homes to operate completely independently of municipal utilities while remaining profoundly luxurious and comfortable.",
            "The article positions these projects as “pioneering models for the future of resilient rural living.”"
        ]
    },
    {
        id: 'n9',
        title: "Bloomberg: Libraries as Civic Hubs",
        category: "Press",
        date: "July 05, 2025",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
        aspect: "aspect-[4/5]",
        content: [
            "Bloomberg CityLab recently explored the changing landscape of municipal infrastructure, focusing heavily on our work across several public library systems in Texas and the Southwest.",
            "The article discusses how our designs prioritize flexibility, integrating community meeting spaces, maker labs, and native gardens that serve a much broader civic purpose than traditional library programming.",
            "“Lake|Flato is proving that thoughtful civic architecture is one of the most effective tools we have for combating social isolation and rebuilding community cohesion,” writes Bloomberg."
        ]
    }
];
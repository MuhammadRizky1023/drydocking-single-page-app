const docks = [
       {
            id: 'DCK-001',
            name: 'Dry Dock Alpha',
            location: 'Jakarta',
            capacity: 5000, 
            availableFrom: '2025-09-10',
            pricePerDay: 1200,
            status: 'available'
        },
        {
            id: 'DCK-002',
            name: 'Harbor Dock 3',
            location: 'Surabaya',
            capacity: 3000,
            availableFrom: '2025-09-05',
            pricePerDay: 900,
            status: 'maintenance'
        },
        {
            id: 'DCK-003',
            name: 'South Dry',
            location: 'Batam',
            capacity: 8000,
            availableFrom: '2025-09-20',
            pricePerDay: 2100,
            status: 'available'
        },
        {
            id: 'DCK-004',
            name: 'South Dry',
            location: 'Riau',
            capacity: 8000,
            availableFrom: '2025-09-18',
            pricePerDay: 2100,
            status: 'maintenance'
        },
        {
            id: 'DCK-005',
            name: 'Harbor Dock 3',
            location: 'Banjarmasin',
            capacity: 8000,
            availableFrom: '2025-09-19',
            pricePerDay: 2100,
            status: 'available'
       },
       {
            id: 'DCK-006',
            name: 'South Dry',
            location: 'Kupang',
            capacity: 8000,
            availableFrom: '2025-09-21',
            pricePerDay: 2100,
            status: 'maintenance'
       },
       {
            id: 'DCK-007',
            name: 'Harbor Dock 3',
            location: 'maluku utara',
            capacity: 8000,
            availableFrom: '2025-09-25',
            pricePerDay: 2100,
            status: 'available'
       },
       {
            id: 'DCK-008',
            name: 'Dry Dock Alpha',
            location: 'Pontianak',
            capacity: 8000,
            availableFrom: '2025-10-20',
            pricePerDay: 2100,
            status: 'maintenance'
    
       }
]

export function getAllDocks (){
    return docks.map(dock => ({...dock}));
}

export function filterDocks({quality, minCapacity, status}){
    return getAllDocks().filter(dock => {
        if (quality && !(`${dock.name} ${dock.location}`.toLowerCase().includes(quality.toLowerCase()))) return false
        if (minCapacity && dock.capacity < Number(minCapacity)) return false
        if (status && status !== 'all' && dock.status !== status) return false
        return true
    })
}
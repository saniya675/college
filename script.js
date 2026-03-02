
const events = [
    {
        id: 1,
        title: "Tech krithi",
        date: "2025-12-25",
        time: "10:00 AM - 3:00 PM",
        location: "Main Auditorium",
        description: "Join us for a day of cutting-edge technology presentations, workshops, and networking opportunities with industry leaders."
    },
    {
        id: 2,
        title: "Vemanotsav",
        date: "2025-12-31",
        time: "2:00 PM - 8:00 PM",
        location: "vemana auditorium",
        description: "Experience diverse cultures through music, dance, food, and art from around the world. A celebration of diversity and unity."
    },
    {
        id: 3,
        title: "Face painting",
        date: "2026-01-25",
        time: "9:00 AM - 5:00 PM",
        location: "room no 14",
        description: "let us paint through and engage ourself in this activity."
    },
    {
        id: 4,
        title: "Mini project Exhibition",
        date: "2026-01-01",
        time: "11:00 AM - 3:00 PM",
        location: "csedept",
        description: "Showcase of innovative projects, research presentations, and interactive demonstrations by students and faculty."
    },
    {
        id: 5,
        title: "Sports day",
        date: "2026-01-11",
        time: "8:00 AM - 5:00 PM",
        location: "St.johns ground",
        description: "Annual inter-college sports championship featuring basketball, football, volleyball, and track & field events."
    },
    {
        id: 6,
        title: "Collage making",
        date: "2026-01-15",
        time: "10:00 AM - 12:00 PM",
        location: "ECE seminar hall",
        description: "present your creativity and enjoy."
    }
];
let registrations = [];
let selectedEvent = null;

const eventsList = document.getElementById('eventsList');
const eventSearch = document.getElementById('eventSearch');
const searchBtn = document.getElementById('searchBtn');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const registrationSection = document.getElementById('registrationSection');
const selectedEventInfo = document.getElementById('selectedEventInfo');
const registrationForm = document.getElementById('registrationForm');
const cancelBtn = document.getElementById('cancelBtn');
const registrationsList = document.getElementById('registrationsList');
const exportBtn = document.getElementById('exportBtn');


function init() {
    displayEvents(events);
    setupEventListeners();
}


function displayEvents(eventsToShow) {
    eventsList.innerHTML = '';
    
    if (eventsToShow.length === 0) {
        eventsList.innerHTML = '<p class="empty-message">No events found matching your search.</p>';
        return;
    }

    eventsToShow.forEach((event, index) => {
        const eventCard = createEventCard(event, index);
        eventsList.appendChild(eventCard);
    });
}


function createEventCard(event, index) {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.setAttribute('data-event-id', event.id);
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="event-id">Event ID: ${event.id}</div>
        <div class="event-title">${event.title}</div>
        <div class="event-date">📅 ${event.date} | ⏰ ${event.time}</div>
        <div class="event-location">📍 ${event.location}</div>
        <div class="event-description">${event.description}</div>
    `;

    card.addEventListener('click', () => selectEvent(event));
    
    return card;
}

function selectEvent(event) {
    selectedEvent = event;
    
    
    selectedEventInfo.innerHTML = `
        <h3>${event.title}</h3>
        <p><strong>Date:</strong> ${event.date} | <strong>Time:</strong> ${event.time}</p>
        <p><strong>Location:</strong> ${event.location}</p>
    `;

    
    registrationSection.style.display = 'block';
    registrationSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });


    document.querySelectorAll('.event-card').forEach(card => {
        card.classList.remove('selected');
        if (card.getAttribute('data-event-id') == event.id) {
            card.classList.add('selected');
        }
    });
}


function setupEventListeners() {
    
    searchBtn.addEventListener('click', handleSearch);
    eventSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    
    clearSearchBtn.addEventListener('click', () => {
        eventSearch.value = '';
        displayEvents(events);
        
        document.querySelectorAll('.event-card').forEach(card => {
            card.classList.remove('selected');
        });
    });

    
    registrationForm.addEventListener('submit', handleFormSubmit);

    
    cancelBtn.addEventListener('click', () => {
        registrationSection.style.display = 'none';
        selectedEvent = null;
        registrationForm.reset();
    
        document.querySelectorAll('.event-card').forEach(card => {
            card.classList.remove('selected');
        });
    });

    
    exportBtn.addEventListener('click', exportToCSV);
}


function handleSearch() {
    const searchValue = eventSearch.value.trim();
    
    if (!searchValue) {
        displayEvents(events);
        return;
    }

    const eventId = parseInt(searchValue);
    
    if (isNaN(eventId)) {
        alert('Please enter a valid event ID (number)');
        return;
    }

    const foundEvent = events.find(event => event.id === eventId);
    
    if (foundEvent) {
        displayEvents([foundEvent]);
        
        setTimeout(() => {
            selectEvent(foundEvent);
        }, 100);
    } else {
        displayEvents([]);
        alert(`No event found with ID: ${eventId}`);
    }
}


function handleFormSubmit(e) {
    e.preventDefault();

    if (!selectedEvent) {
        alert('Please select an event first');
        return;
    }

    
    const formData = {
        eventId: selectedEvent.id,
        eventName: selectedEvent.title,
        eventDate: selectedEvent.date,
        eventTime: selectedEvent.time,
        eventLocation: selectedEvent.location,
        studentName: document.getElementById('studentName').value.trim(),
        studentEmail: document.getElementById('studentEmail').value.trim(),
        studentId: document.getElementById('studentId').value.trim(),
        phoneNumber: document.getElementById('phoneNumber').value.trim(),
        department: document.getElementById('department').value || 'Not specified',
        year: document.getElementById('year').value || 'Not specified',
        notes: document.getElementById('notes').value.trim() || 'None',
        registrationDate: new Date().toISOString().split('T')[0],
        registrationTime: new Date().toTimeString().split(' ')[0]
    };

    
    registrations.push(formData);

    
    updateRegistrationsDisplay();
    enableExportButton();

    
    registrationForm.reset();
    registrationSection.style.display = 'none';
    selectedEvent = null;

    
    document.querySelectorAll('.event-card').forEach(card => {
        card.classList.remove('selected');
    });

    
    alert(`Successfully registered for "${formData.eventName}"!`);
}


function updateRegistrationsDisplay() {
    if (registrations.length === 0) {
        registrationsList.innerHTML = '<p class="empty-message">No registrations yet. Register for an event to get started!</p>';
        return;
    }

    registrationsList.innerHTML = '';
    
    registrations.forEach((registration, index) => {
        const registrationItem = document.createElement('div');
        registrationItem.className = 'registration-item new';
        registrationItem.style.animationDelay = `${index * 0.05}s`;
        
        registrationItem.innerHTML = `
            <div class="registration-item-header">
                <h3>${registration.studentName}</h3>
                <div class="registration-event-name">${registration.eventName}</div>
            </div>
            <div class="registration-details">
                <div class="registration-detail"><strong>Email:</strong> ${registration.studentEmail}</div>
                <div class="registration-detail"><strong>Student ID:</strong> ${registration.studentId}</div>
                <div class="registration-detail"><strong>Phone:</strong> ${registration.phoneNumber}</div>
                <div class="registration-detail"><strong>Department:</strong> ${registration.department}</div>
                <div class="registration-detail"><strong>Year:</strong> ${registration.year}</div>
                <div class="registration-detail"><strong>Event Date:</strong> ${registration.eventDate}</div>
                <div class="registration-detail"><strong>Event Time:</strong> ${registration.eventTime}</div>
                <div class="registration-detail"><strong>Location:</strong> ${registration.eventLocation}</div>
                ${registration.notes !== 'None' ? `<div class="registration-detail"><strong>Notes:</strong> ${registration.notes}</div>` : ''}
                <div class="registration-detail"><strong>Registered:</strong> ${registration.registrationDate} at ${registration.registrationTime}</div>
            </div>
        `;

        registrationsList.appendChild(registrationItem);
        
        
        setTimeout(() => {
            registrationItem.classList.remove('new');
        }, 600);
    });
}


function enableExportButton() {
    if (registrations.length > 0) {
        exportBtn.disabled = false;
    }
}


function exportToCSV() {
    if (registrations.length === 0) {
        alert('No registrations to export');
        return;
    }

    // Define CSV headers
    const headers = [
        'Event ID',
        'Event Name',
        'Event Date',
        'Event Time',
        'Event Location',
        'Student Name',
        'Email',
        'Student ID',
        'Phone Number',
        'Department',
        'Year of Study',
        'Notes',
        'Registration Date',
        'Registration Time'
    ];

    // Create CSV content
    let csvContent = headers.join(',') + '\n';

    registrations.forEach(registration => {
        const row = [
            registration.eventId,
            `"${registration.eventName}"`,
            registration.eventDate,
            registration.eventTime,
            `"${registration.eventLocation}"`,
            `"${registration.studentName}"`,
            registration.studentEmail,
            registration.studentId,
            registration.phoneNumber,
            `"${registration.department}"`,
            `"${registration.year}"`,
            `"${registration.notes}"`,
            registration.registrationDate,
            registration.registrationTime
        ];
        csvContent += row.join(',') + '\n';
    });

    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `event_registrations_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    
    alert(`Successfully exported ${registrations.length} registration(s) to CSV!`);
}


document.addEventListener('DOMContentLoaded', init);
// client/script.js
const form = document.getElementById('applicationForm');
const list = document.getElementById('applicationList');
const messageElement = document.getElementById('message');
const API_URL = 'http://localhost:5000/api/applications'; 

// Function to fetch and display applications (GET request)
async function fetchApplications() {
    list.innerHTML = ''; 
    try {
        const response = await fetch(API_URL);
        const applications = await response.json();

        applications.forEach(app => {
            const listItem = document.createElement('li');
            const date = new Date(app.applicationDate).toLocaleDateString();
            
            const statusBadge = `<span class="status-badge status-${app.status}">${app.status}</span>`;

            listItem.innerHTML = `
                <div>
                    <strong>${app.companyName}</strong> - ${app.position}
                    <br>Applied: ${date}
                </div>
                ${statusBadge}
            `;
            list.appendChild(listItem);
        });

    } catch (error) {
        console.error('Failed to fetch applications:', error);
        list.innerHTML = '<li>Error: Failed to load applications. Check server connection.</li>';
    }
}

// Function to handle form submission (POST request)
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    messageElement.textContent = ''; 

    const applicationData = {
        companyName: document.getElementById('companyName').value.trim(),
        position: document.getElementById('position').value.trim(),
        applicationDate: document.getElementById('applicationDate').value,
        status: document.getElementById('status').value,
        notes: document.getElementById('notes').value.trim(),
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(applicationData)
        });

        const result = await response.json();

        if (response.ok) {
            // Success
            messageElement.textContent = result.message; 
            messageElement.style.color = 'green';
            form.reset();
            fetchApplications(); 
        } else {
            // Failure (due to Duplicate or Future Date validation)
            messageElement.textContent = result.error || 'Submission failed. Check your inputs.'; 
            messageElement.style.color = 'red';
        }

    } catch (error) {
        console.error('Error submitting application:', error);
        messageElement.textContent = 'Network error or server connection failed.';
        messageElement.style.color = 'red';
    }
});

// Initial load of applications when the page opens
fetchApplications();
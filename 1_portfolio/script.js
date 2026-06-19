// Function to handle the form submission
function submitRecommendation(event) {
	// Prevent the default form submission (page reload)
	event.preventDefault();

	// Get values from the form
	const name = document.getElementById("recName").value;
	const text = document.getElementById("recText").value;

	// Create a new recommendation card element
	const newRecCard = document.createElement("div");
	newRecCard.classList.add("recommendation-card");

	// Format the inner HTML to match existing recommendations
	newRecCard.innerHTML = `<p>"${text}" - ${name}</p>`;

	// Append the new recommendation to the list
	document.getElementById("recommendation-list").appendChild(newRecCard);

	// Clear the form fields
	document.getElementById("recommendationForm").reset();

	// Trigger the popup ONLY when a new recommendation is submitted (Task 3 requirement)
	showPopup();
}

// Function to display the popup
function showPopup() {
	const popup = document.getElementById("popup");
	popup.classList.remove("popup-hidden");
	popup.classList.add("popup-visible");
}

// Function to close the popup
function closePopup() {
	const popup = document.getElementById("popup");
	popup.classList.remove("popup-visible");
	popup.classList.add("popup-hidden");
}

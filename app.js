// Simple Payroll System - DOM Manipulation
// Lab 9 Implementation

// Get all DOM elements
const form = document.getElementById('payrollForm');
const empNameInput = document.getElementById('empName');
const hoursInput = document.getElementById('hours');
const rateInput = document.getElementById('rate');
const taxInput = document.getElementById('tax');
const otherDedInput = document.getElementById('otherDed');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const msgDiv = document.getElementById('msg');
const payrollTbody = document.getElementById('payrollTbody');

// Summary elements
const sumEmployees = document.getElementById('sumEmployees');
const sumGross = document.getElementById('sumGross');
const sumDed = document.getElementById('sumDed');
const sumNet = document.getElementById('sumNet');

// Store payroll records
let payrollRecords = [];
let recordCounter = 1;

// Form submission handler
form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Read inputs from the form
  const name = empNameInput.value.trim();
  const hours = parseFloat(hoursInput.value);
  const rate = parseFloat(rateInput.value);
  const taxPercent = parseFloat(taxInput.value);
  const otherDeductions = parseFloat(otherDedInput.value);
  
  // Compute payroll
  const gross = hours * rate;
  const taxDeduction = gross * (taxPercent / 100);
  const netPay = gross - taxDeduction - otherDeductions;
  
  // Create record object
  const record = {
    id: recordCounter++,
    name: name,
    hours: hours,
    rate: rate,
    gross: gross,
    tax: taxDeduction,
    other: otherDeductions,
    net: netPay
  };
  
  // Add to records array
  payrollRecords.push(record);
  
  // Insert row into the table
  insertRow(record);
  
  // Update summary totals
  updateSummary();
  
  // Show success message
  showMessage('Payroll record added successfully!', 'success');
  
  // Clear form
  form.reset();
  taxInput.value = '10'; // Reset tax to default
  otherDedInput.value = '0'; // Reset other deductions to default
  empNameInput.focus();
});

// Insert row into table using DOM methods
function insertRow(record) {
  const row = document.createElement('tr');
  
  // Create cells
  const cellId = document.createElement('td');
  cellId.textContent = record.id;
  
  const cellName = document.createElement('td');
  cellName.textContent = record.name;
  
  const cellHours = document.createElement('td');
  cellHours.textContent = record.hours.toFixed(2);
  
  const cellRate = document.createElement('td');
  cellRate.textContent = '₱' + record.rate.toFixed(2);
  
  const cellGross = document.createElement('td');
  cellGross.textContent = '₱' + record.gross.toFixed(2);
  
  const cellTax = document.createElement('td');
  cellTax.textContent = '₱' + record.tax.toFixed(2);
  
  const cellOther = document.createElement('td');
  cellOther.textContent = '₱' + record.other.toFixed(2);
  
  const cellNet = document.createElement('td');
  cellNet.textContent = '₱' + record.net.toFixed(2);
  cellNet.style.fontWeight = 'bold';
  
  const cellActions = document.createElement('td');
  
  // Edit button
  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.className = 'secondary';
  editBtn.style.fontSize = '0.825rem';
  editBtn.style.padding = '0.5rem 0.875rem';
  editBtn.style.marginRight = '0.5rem';
  editBtn.addEventListener('click', function() {
    editRow(record.id, row);
  });
  
  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'secondary';
  deleteBtn.style.fontSize = '0.825rem';
  deleteBtn.style.padding = '0.5rem 0.875rem';
  deleteBtn.style.background = 'linear-gradient(135deg, rgba(238, 19, 19, 0.15), rgba(220, 38, 38, 0.1))';
  deleteBtn.style.border = '1.5px solid rgba(12, 12, 12, 0.3)';
  deleteBtn.style.color = '#111010';
  deleteBtn.addEventListener('click', function() {
    deleteRow(record.id, row);
  });
  
  cellActions.appendChild(editBtn);
  cellActions.appendChild(deleteBtn);
  
  // Append all cells to row
  row.appendChild(cellId);
  row.appendChild(cellName);
  row.appendChild(cellHours);
  row.appendChild(cellRate);
  row.appendChild(cellGross);
  row.appendChild(cellTax);
  row.appendChild(cellOther);
  row.appendChild(cellNet);
  row.appendChild(cellActions);
  
  // Add row to tbody
  payrollTbody.appendChild(row);
}

// Edit a row - load values back to form and update on submit
function editRow(recordId, rowElement) {
  const record = payrollRecords.find(r => r.id === recordId);
  if (!record) return;
  
  // Load values back to form
  empNameInput.value = record.name;
  hoursInput.value = record.hours;
  rateInput.value = record.rate;
  // Calculate tax percentage from tax amount
  taxInput.value = ((record.tax / record.gross) * 100).toFixed(2);
  otherDedInput.value = record.other;
  
  // Delete the old record
  deleteRow(recordId, rowElement);
  
  // Show message
  showMessage('Record loaded for editing. Update and submit.', 'info');
  
  // Focus on name input
  empNameInput.focus();
}

// Delete a row and update totals
function deleteRow(recordId, rowElement) {
  // Remove from array
  const index = payrollRecords.findIndex(r => r.id === recordId);
  if (index !== -1) {
    payrollRecords.splice(index, 1);
  }
  
  // Remove row from table
  rowElement.remove();
  
  // Update summary
  updateSummary();
  
  // Show message
  showMessage('Record deleted successfully.', 'success');
}

// Update summary totals automatically with animation
function updateSummary() {
  const employeeCount = payrollRecords.length;
  const totalGross = payrollRecords.reduce((sum, r) => sum + r.gross, 0);
  const totalDeductions = payrollRecords.reduce((sum, r) => sum + r.tax + r.other, 0);
  const totalNet = payrollRecords.reduce((sum, r) => sum + r.net, 0);
  
  // Animate the numbers
  animateNumber(sumEmployees, employeeCount, 0);
  animateNumber(sumGross, totalGross, 2, '₱');
  animateNumber(sumDed, totalDeductions, 2, '₱');
  animateNumber(sumNet, totalNet, 2, '₱');
}

// Animate number changes
function animateNumber(element, targetValue, decimals = 0, prefix = '') {
  const currentValue = parseFloat(element.textContent.replace(/[^\d.-]/g, '')) || 0;
  const difference = targetValue - currentValue;
  const duration = 500;
  const steps = 30;
  const stepValue = difference / steps;
  const stepDuration = duration / steps;
  
  let current = currentValue;
  let step = 0;
  
  const timer = setInterval(() => {
    step++;
    current += stepValue;
    
    if (step >= steps) {
      current = targetValue;
      clearInterval(timer);
    }
    
    element.textContent = prefix + current.toFixed(decimals);
  }, stepDuration);
}

// Clear all records
clearAllBtn.addEventListener('click', function() {
  if (payrollRecords.length === 0) {
    showMessage('No records to clear.', 'info');
    return;
  }
  
  if (confirm('Are you sure you want to clear all payroll records?')) {
    // Clear array
    payrollRecords = [];
    
    // Clear table
    payrollTbody.innerHTML = '';
    
    // Update summary
    updateSummary();
    
    // Show message
    showMessage('All records cleared.', 'success');
  }
});

// Reset form button
resetBtn.addEventListener('click', function() {
  form.reset();
  taxInput.value = '10';
  otherDedInput.value = '0';
  msgDiv.textContent = '';
  empNameInput.focus();
});

// Show message helper with enhanced styling
function showMessage(message, type) {
  msgDiv.textContent = message;
  msgDiv.style.display = 'block';
  
  if (type === 'success') {
    msgDiv.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(5, 150, 105, 0.1))';
    msgDiv.style.border = '1px solid rgba(16, 185, 129, 0.3)';
    msgDiv.style.color = '#6ee7b7';
  } else if (type === 'error') {
    msgDiv.style.background = 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))';
    msgDiv.style.border = '1px solid rgba(239, 68, 68, 0.3)';
    msgDiv.style.color = '#fca5a5';
  } else {
    msgDiv.style.background = 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(37, 99, 235, 0.1))';
    msgDiv.style.border = '1px solid rgba(59, 130, 246, 0.3)';
    msgDiv.style.color = '#93c5fd';
  }
  
  // Clear message after 4 seconds
  setTimeout(() => {
    msgDiv.textContent = '';
    msgDiv.style.display = 'none';
  }, 4000);
}

// Initialize - set focus on name input
empNameInput.focus();
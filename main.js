document.addEventListener('DOMContentLoaded', function() {
            // Set today's date as default for invoice date
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('invoiceDate').value = today;
            
            // Set due date to 15 days from today
            const dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 15);
            document.getElementById('dueDate').value = dueDate.toISOString().split('T')[0];
            
            // Template selection
            const templateCards = document.querySelectorAll('.template-card');
            templateCards.forEach(card => {
                card.addEventListener('click', function() {
                    templateCards.forEach(c => c.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
            
            // Add new item row
            document.getElementById('addItemBtn').addEventListener('click', function() {
                const tbody = document.getElementById('invoiceItems');
                const newRow = document.createElement('tr');
                newRow.innerHTML = `
                    <td><input type="text" placeholder="Item description" class="item-desc"></td>
                    <td><input type="number" placeholder="Qty" class="item-qty" min="1" value="1"></td>
                    <td><input type="number" placeholder="Price" class="item-price" min="0" step="0.01"></td>
                    <td class="item-total">$0.00</td>
                `;
                tbody.appendChild(newRow);
                
                // Add event listeners to new inputs
                addItemEventListeners(newRow);
            });
            
            // Calculate totals when inputs change
            function addItemEventListeners(row) {
                const qtyInput = row.querySelector('.item-qty');
                const priceInput = row.querySelector('.item-price');
                const totalCell = row.querySelector('.item-total');
                
                function calculateRowTotal() {
                    const qty = parseFloat(qtyInput.value) || 0;
                    const price = parseFloat(priceInput.value) || 0;
                    const total = qty * price;
                    totalCell.textContent = '$' + total.toFixed(2);
                    calculateInvoiceTotal();
                }
                
                qtyInput.addEventListener('input', calculateRowTotal);
                priceInput.addEventListener('input', calculateRowTotal);
            }
            
            // Add event listeners to initial row
            document.querySelectorAll('#invoiceItems tr').forEach(row => {
                addItemEventListeners(row);
            });
            
            // Calculate total invoice amount
            function calculateInvoiceTotal() {
                const totalCells = document.querySelectorAll('.item-total');
                let total = 0;
                
                totalCells.forEach(cell => {
                    const value = parseFloat(cell.textContent.replace('$', '')) || 0;
                    total += value;
                });
                
                document.getElementById('invoiceTotal').textContent = '$' + total.toFixed(2);
            }
            
            // Generate invoice preview
            document.getElementById('generateInvoiceBtn').addEventListener('click', function() {
                const clientSelect = document.getElementById('clientSelect');
                const invoiceDate = document.getElementById('invoiceDate').value;
                const dueDate = document.getElementById('dueDate').value;
                
                if (!clientSelect.value) {
                    alert('Please select a client');
                    return;
                }
                
                // Format dates
                const formattedInvoiceDate = formatDate(invoiceDate);
                const formattedDueDate = formatDate(dueDate);
                
                // Update preview
                document.getElementById('previewInvoiceDate').textContent = formattedInvoiceDate;
                document.getElementById('previewDueDate').textContent = formattedDueDate;
                
                // Set client info based on selection
                setClientInfo(clientSelect.value);
                
                // Update items in preview
                updatePreviewItems();
                
                // Show preview
                document.getElementById('invoicePreview').style.display = 'block';
                
                // Scroll to preview
                document.getElementById('invoicePreview').scrollIntoView({ behavior: 'smooth' });
            });
            
            // Format date from YYYY-MM-DD to MM/DD/YYYY
            function formatDate(dateString) {
                const date = new Date(dateString);
                return (date.getMonth() + 1) + '/' + date.getDate() + '/' + date.getFullYear();
            }
            
            // Set client information in preview
            function setClientInfo(clientId) {
                const clientInfo = {
                    client1: {
                        name: 'ABC Corporation',
                        address: '123 Corporate Blvd, Business City, BC 12345',
                        email: 'accounting@abccorp.com'
                    },
                    client2: {
                        name: 'XYZ Enterprises',
                        address: '456 Enterprise Ave, Commerce City, CC 67890',
                        email: 'payments@xyzenterprises.com'
                    },
                    client3: {
                        name: 'Global Solutions Inc.',
                        address: '789 Worldwide Drive, Global City, GC 11223',
                        email: 'billing@globalsolutions.com'
                    }
                };
                
                const client = clientInfo[clientId] || {
                    name: 'Client Name',
                    address: 'Client Address',
                    email: 'client@email.com'
                };
                
                document.getElementById('previewClient').textContent = client.name;
                document.getElementById('previewClientAddress').textContent = client.address;
                document.getElementById('previewClientEmail').textContent = client.email;
            }

            // Add custom template using microsoft

            
            const template_card = document.getElementById( "template-card");
            template_card.addEventListener('click', () => {
            window.open('https://create.microsoft.com/en-us/templates/invoices', '_blank');

            });

            
            // Update items in the preview
            function updatePreviewItems() {
                const previewItems = document.getElementById('previewItems');
                previewItems.innerHTML = '';
                
                const items = document.querySelectorAll('#invoiceItems tr');
                let total = 0;
                
                items.forEach(row => {
                    const desc = row.querySelector('.item-desc').value || 'Item description';
                    const qty = parseFloat(row.querySelector('.item-qty').value) || 0;
                    const price = parseFloat(row.querySelector('.item-price').value) || 0;
                    const amount = qty * price;
                    total += amount;
                    
                    const newRow = document.createElement('tr');
                    newRow.innerHTML = `
                        <td>${desc}</td>
                        <td>${qty}</td>
                        <td>$${price.toFixed(2)}</td>
                        <td>$${amount.toFixed(2)}</td>
                    `;
                    previewItems.appendChild(newRow);
                });
                
                document.getElementById('previewTotal').textContent = '$' + total.toFixed(2);
            }
            
            // Save as draft
            document.getElementById('saveDraftBtn').addEventListener('click', function() {
                alert('Invoice saved as draft successfully!');
            });
            
            // New invoice button
            document.getElementById('newInvoiceBtn').addEventListener('click', function() {
                document.getElementById('invoicePreview').style.display = 'none';
                document.getElementById('clientSelect').value = '';
                
                // Reset items to one empty row
                const tbody = document.getElementById('invoiceItems');
                tbody.innerHTML = `
                    <tr>
                        <td><input type="text" placeholder="Item description" class="item-desc"></td>
                        <td><input type="number" placeholder="Qty" class="item-qty" min="1" value="1"></td>
                        <td><input type="number" placeholder="Price" class="item-price" min="0" step="0.01"></td>
                        <td class="item-total">$0.00</td>
                    </tr>
                `;
                
                // Add event listeners to the new row
                addItemEventListeners(tbody.querySelector('tr'));
                
                calculateInvoiceTotal();
                
                // Scroll to top
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
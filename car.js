 document.getElementById('storeBtn').addEventListener('click', function() {
            const brand = document.getElementById('brand').value.trim();
            const price = document.getElementById('price').value.trim();
            const key = document.getElementById('key').value.trim();

            if (brand && price && key) {
                const vehicle = { carBrand: brand, price: price };
                localStorage.setItem(key, JSON.stringify(vehicle));
                alert('Record stored successfully!');
                // Clear inputs
                document.getElementById('brand').value = '';
                document.getElementById('price').value = '';
                document.getElementById('key').value = '';
            } else {
                alert('Please fill in all fields.');
            }
        });

        document.getElementById('retrieveBtn').addEventListener('click', function() {
            const key = document.getElementById('retrieveKey').value.trim();
            if (key) {
                const item = localStorage.getItem(key);
                if (item) {
                    const vehicle = JSON.parse(item);
                    alert(`Car Brand: ${vehicle.carBrand}\nPrice: ${vehicle.price}`);
                } else {
                    alert('No record found for this key.');
                }
                // Clear input
                document.getElementById('retrieveKey').value = '';
            } else {
                alert('Please enter a key.');
            }
        });

        document.getElementById('deleteBtn').addEventListener('click', function() {
            const key = document.getElementById('deleteKey').value.trim();

            if (key) {
                if (localStorage.getItem(key)) {
                    localStorage.removeItem(key);
                    alert('Record removed successfully!');
                } else {
                    alert('No record found for this key.');
                }
                // Clear input
                document.getElementById('deleteKey').value = '';
            } else {
                alert('Please enter a key.');
            }
        });

        document.getElementById('clearBtn').addEventListener('click', function() {
            localStorage.clear();
            alert('All records cleared!');
        });
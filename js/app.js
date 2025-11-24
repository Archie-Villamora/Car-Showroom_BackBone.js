var app = app || {};

$(function() {
    app.cars = new app.Cars();
    app.clients = new app.Clients();
    app.transactions = new app.Transactions();

    // Check if we need to update data (version control)
    var dataVersion = localStorage.getItem('carShowroomDataVersion');
    var currentVersion = '2.2'; // Increment this when images/data structure changes
    
    if (dataVersion !== currentVersion) {
        // Clear old data
        localStorage.removeItem('cars-backbone');
        localStorage.setItem('carShowroomDataVersion', currentVersion);
    }

    // Fetch data from local storage
    app.cars.fetch();
    app.clients.fetch();
    app.transactions.fetch();

    // If no cars, add all the car data
    if (app.cars.length === 0) {
        // Toyota Camry - 3 cars
        app.cars.create({
            make: 'Toyota',
            model: 'Camry',
            price: 24000,
            color: 'Silver',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg/1200px-2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg'
        });
        app.cars.create({
            make: 'Toyota',
            model: 'Camry',
            price: 24000,
            color: 'Black',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg/1200px-2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg'
        });
        app.cars.create({
            make: 'Toyota',
            model: 'Camry',
            price: 24000,
            color: 'White',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg/1200px-2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg'
        });
        
        // Honda Civic - 2 cars
        app.cars.create({
            make: 'Honda',
            model: 'Civic',
            price: 22000,
            color: 'Blue',
            image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Honda',
            model: 'Civic',
            price: 22000,
            color: 'Red',
            image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=300&fit=crop'
        });
        
        // Tesla Model 3 - 5 cars
        app.cars.create({
            make: 'Tesla',
            model: 'Model 3',
            price: 35000,
            color: 'White',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/2019_Tesla_Model_3_Performance_AWD_Front.jpg/1200px-2019_Tesla_Model_3_Performance_AWD_Front.jpg'
        });
        app.cars.create({
            make: 'Tesla',
            model: 'Model 3',
            price: 35000,
            color: 'Black',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/2019_Tesla_Model_3_Performance_AWD_Front.jpg/1200px-2019_Tesla_Model_3_Performance_AWD_Front.jpg'
        });
        app.cars.create({
            make: 'Tesla',
            model: 'Model 3',
            price: 35000,
            color: 'Red',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/2019_Tesla_Model_3_Performance_AWD_Front.jpg/1200px-2019_Tesla_Model_3_Performance_AWD_Front.jpg'
        });
        app.cars.create({
            make: 'Tesla',
            model: 'Model 3',
            price: 35000,
            color: 'Blue',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/2019_Tesla_Model_3_Performance_AWD_Front.jpg/1200px-2019_Tesla_Model_3_Performance_AWD_Front.jpg'
        });
        app.cars.create({
            make: 'Tesla',
            model: 'Model 3',
            price: 35000,
            color: 'Silver',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/2019_Tesla_Model_3_Performance_AWD_Front.jpg/1200px-2019_Tesla_Model_3_Performance_AWD_Front.jpg'
        });
        
        // BMW 3 Series - 1 car
        app.cars.create({
            make: 'BMW',
            model: '3 Series',
            price: 41000,
            color: 'Black',
            image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop'
        });
        
        // Mercedes-Benz C-Class - 4 cars
        app.cars.create({
            make: 'Mercedes-Benz',
            model: 'C-Class',
            price: 43000,
            color: 'Silver',
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Mercedes-Benz',
            model: 'C-Class',
            price: 43000,
            color: 'White',
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Mercedes-Benz',
            model: 'C-Class',
            price: 43000,
            color: 'Black',
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Mercedes-Benz',
            model: 'C-Class',
            price: 43000,
            color: 'Blue',
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop'
        });
        
        // Audi A4 - 2 cars
        app.cars.create({
            make: 'Audi',
            model: 'A4',
            price: 39000,
            color: 'Gray',
            image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Audi',
            model: 'A4',
            price: 39000,
            color: 'White',
            image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop'
        });
        
        // Ford Mustang - 3 cars
        app.cars.create({
            make: 'Ford',
            model: 'Mustang',
            price: 27000,
            color: 'Red',
            image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Ford',
            model: 'Mustang',
            price: 27000,
            color: 'Yellow',
            image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Ford',
            model: 'Mustang',
            price: 27000,
            color: 'Black',
            image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop'
        });
        
        // Porsche 911 - 2 cars
        app.cars.create({
            make: 'Porsche',
            model: '911',
            price: 92000,
            color: 'Silver',
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Porsche',
            model: '911',
            price: 92000,
            color: 'Red',
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop'
        });
        
        // Chevrolet Corvette - 4 cars
        app.cars.create({
            make: 'Chevrolet',
            model: 'Corvette',
            price: 60000,
            color: 'Yellow',
            image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Chevrolet',
            model: 'Corvette',
            price: 60000,
            color: 'Red',
            image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Chevrolet',
            model: 'Corvette',
            price: 60000,
            color: 'Black',
            image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Chevrolet',
            model: 'Corvette',
            price: 60000,
            color: 'Blue',
            image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop'
        });
        
        // Lexus ES - 3 cars
        app.cars.create({
            make: 'Lexus',
            model: 'ES',
            price: 41000,
            color: 'Pearl White',
            image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Lexus',
            model: 'ES',
            price: 41000,
            color: 'Silver',
            image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Lexus',
            model: 'ES',
            price: 41000,
            color: 'Black',
            image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop'
        });
        
        // Nissan GT-R - 1 car
        app.cars.create({
            make: 'Nissan',
            model: 'GT-R',
            price: 113000,
            color: 'Midnight Blue',
            image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&h=300&fit=crop'
        });
        
        // Volkswagen Golf GTI - 5 cars
        app.cars.create({
            make: 'Volkswagen',
            model: 'Golf GTI',
            price: 29000,
            color: 'Red',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Volkswagen',
            model: 'Golf GTI',
            price: 29000,
            color: 'White',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Volkswagen',
            model: 'Golf GTI',
            price: 29000,
            color: 'Black',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Volkswagen',
            model: 'Golf GTI',
            price: 29000,
            color: 'Gray',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Volkswagen',
            model: 'Golf GTI',
            price: 29000,
            color: 'Blue',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop'
        });
        
        // Subaru WRX STI - 2 cars
        app.cars.create({
            make: 'Subaru',
            model: 'WRX STI',
            price: 37000,
            color: 'Rally Blue',
            image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop'
        });
        app.cars.create({
            make: 'Subaru',
            model: 'WRX STI',
            price: 37000,
            color: 'White',
            image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop'
        });
    }

    if (app.clients.length === 0) {
        app.clients.create({
            name: 'John Doe',
            address: '123 Main St',
            cardDetails: '**** **** **** 1234'
        });
    }

    app.appView = new app.AppView();
});
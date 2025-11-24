var app = app || {};

app.AppView = Backbone.View.extend({
    el: '#app-container',

    initialize: function() {
        this.carListView = new app.CarListView();
        this.clientListView = new app.ClientListView();
        this.transactionListView = new app.TransactionListView();
        
        // Check authentication
        this.checkAuth();

        // Bind navigation
        $('#nav-showroom').on('click', this.showShowroom.bind(this));
        $('#nav-clients').on('click', this.showClients.bind(this));
        $('#nav-transactions').on('click', this.showTransactions.bind(this));
        $('#nav-logout').on('click', this.logout.bind(this));

        // Bind Login Form
        $('#login-form').on('submit', this.handleLogin.bind(this));

        // Bind Modal Save Buttons
        $(document).on('click', '#btn-save-car', this.saveCar.bind(this));
        $(document).on('click', '#btn-save-client', this.saveClient.bind(this));
        $(document).on('click', '#btn-confirm-buy', this.confirmBuy.bind(this));
        $(document).on('click', '#link-new-client', this.switchToNewClient.bind(this));

        this.render();
        if (this.isAuthenticated) {
            this.showShowroom(); // Default view
        }
    },
    
    checkAuth: function() {
        this.isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
        if (!this.isAuthenticated) {
            this.showLogin();
        } else {
            this.hideLogin();
        }
    },
    
    showLogin: function() {
        $('#login-screen').show();
        $('nav').hide();
        $('#app-container').hide();
    },
    
    hideLogin: function() {
        $('#login-screen').hide();
        $('nav').show();
        $('#app-container').show();
    },
    
    handleLogin: function(e) {
        e.preventDefault();
        var username = $('#username').val();
        var password = $('#password').val();
        
        // Simple authentication (demo purposes)
        if (username === 'admin' && password === 'admin123') {
            localStorage.setItem('isAuthenticated', 'true');
            this.isAuthenticated = true;
            this.hideLogin();
            this.showShowroom();
        } else {
            alert('Invalid credentials. Please use:\nUsername: admin\nPassword: admin123');
        }
    },
    
    logout: function(e) {
        e.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isAuthenticated');
            this.isAuthenticated = false;
            this.showLogin();
        }
    },

    render: function() {
        // Main container is managed by subviews
    },

    showShowroom: function(e) {
        if(e) e.preventDefault();
        $('.nav-item').removeClass('active');
        $('#nav-showroom').parent().addClass('active');
        this.carListView.setElement(this.$el).render();
    },

    showClients: function(e) {
        if(e) e.preventDefault();
        $('.nav-item').removeClass('active');
        $('#nav-clients').parent().addClass('active');
        this.clientListView.setElement(this.$el).render();
    },
    
    showTransactions: function(e) {
        if(e) e.preventDefault();
        $('.nav-item').removeClass('active');
        $('#nav-transactions').parent().addClass('active');
        this.transactionListView.setElement(this.$el).render();
    },

    // Car Modal
    openCarModal: function(model) {
        this.currentCarModel = model;
        if (model) {
            $('#carModalLabel').text('Edit Car');
            $('#car-id').val(model.id);
            $('#car-make').val(model.get('make'));
            $('#car-model').val(model.get('model'));
            $('#car-price').val(model.get('price'));
            $('#car-color').val(model.get('color'));
            $('#car-quantity').val(model.get('quantity') || 1);
            $('#car-image').val(model.get('image'));
        } else {
            $('#carModalLabel').text('Add New Car');
            $('#car-form')[0].reset();
            $('#car-id').val('');
            $('#car-quantity').val(1);
        }
        $('#carModal').modal('show');
    },

    saveCar: function() {
        var quantity = parseInt($('#car-quantity').val()) || 1;
        var carData = {
            make: $('#car-make').val(),
            model: $('#car-model').val(),
            price: parseFloat($('#car-price').val()),
            color: $('#car-color').val(),
            quantity: quantity,
            image: $('#car-image').val()
        };

        if (this.currentCarModel) {
            this.currentCarModel.save(carData);
        } else {
            // Create multiple instances based on quantity
            for (var i = 0; i < quantity; i++) {
                app.cars.create(carData);
            }
        }
        $('#carModal').modal('hide');
    },

    // Client Modal
    openClientModal: function(model) {
        this.currentClientModel = model;
        if (model) {
            $('#clientModalLabel').text('Edit Client');
            $('#client-id').val(model.id);
            $('#client-name').val(model.get('name'));
            $('#client-address').val(model.get('address'));
            $('#client-card').val(model.get('cardDetails'));
        } else {
            $('#clientModalLabel').text('Add New Client');
            var form = document.getElementById('client-form');
            if (form) {
                form.reset();
            }
            $('#client-id').val('');
            $('#client-name').val('');
            $('#client-address').val('');
            $('#client-card').val('');
        }
        
        // Ensure no modal backdrop conflicts
        $('.modal-backdrop').remove();
        $('body').removeClass('modal-open').css('padding-right', '');
        
        $('#clientModal').modal('show');
    },

    saveClient: function() {
        var clientData = {
            name: $('#client-name').val(),
            address: $('#client-address').val(),
            cardDetails: $('#client-card').val()
        };

        if (this.currentClientModel) {
            this.currentClientModel.save(clientData);
            $('#clientModal').modal('hide');
        } else {
            var newClient = app.clients.create(clientData);
            
            // If we should return to buy modal, do so
            if (this.returnToBuyModal && this.tempCarModel) {
                var self = this;
                
                $('#clientModal').one('hidden.bs.modal', function() {
                    // Clean up modal remnants
                    $('.modal-backdrop').remove();
                    $('body').removeClass('modal-open').css('padding-right', '');
                    
                    setTimeout(function() {
                        self.openBuyModal(self.tempCarModel);
                        // Pre-select the newly created client
                        setTimeout(function() {
                            $('#select-client').val(newClient.id);
                        }, 100);
                    }, 150);
                });
                
                this.returnToBuyModal = false;
                this.tempCarModel = null;
            }
            
            $('#clientModal').modal('hide');
        }
    },

    // Buy Modal
    openBuyModal: function(carModel) {
        this.buyCarModel = carModel;
        var template = _.template($('#buy-modal-template').html());
        
        // Remove existing modal if any
        $('#buyModal').remove();
        
        // Append new modal to body
        $('body').append(template(carModel.toJSON()));
        
        // Populate clients
        var $select = $('#select-client');
        app.clients.each(function(client) {
            $select.append($('<option>', {
                value: client.id,
                text: client.get('name')
            }));
        });

        $('#buyModal').modal('show');
    },

    confirmBuy: function() {
        var clientId = $('#select-client').val();
        if (!clientId) {
            alert('Please select a client.');
            return;
        }
        
        var client = app.clients.get(clientId);
        var car = this.buyCarModel;
        
        // Create transaction record
        var transactionId = 'TXN' + Date.now();
        var purchaseDate = new Date().toLocaleString();
        
        app.transactions.create({
            transactionId: transactionId,
            carMake: car.get('make'),
            carModel: car.get('model'),
            carColor: car.get('color'),
            carPrice: car.get('price'),
            carImage: car.get('image'),
            clientName: client.get('name'),
            clientAddress: client.get('address'),
            clientCard: client.get('cardDetails'),
            purchaseDate: purchaseDate
        });
        
        alert('Car sold to ' + client.get('name') + '!\nTransaction ID: ' + transactionId);
        
        // Remove car from showroom
        car.destroy();
        
        $('#buyModal').modal('hide');
    },

    switchToNewClient: function(e) {
        e.preventDefault();
        var buyCarModel = this.buyCarModel;
        
        // Store reference to car model and set flag for reopening buy modal
        this.returnToBuyModal = true;
        this.tempCarModel = buyCarModel;
        
        var self = this;
        
        // Use Bootstrap modal events to properly handle transition
        $('#buyModal').one('hidden.bs.modal', function() {
            // Remove the modal backdrop
            $('.modal-backdrop').remove();
            $('body').removeClass('modal-open');
            $('body').css('padding-right', '');
            
            // Wait a bit more then open client modal
            setTimeout(function() {
                self.openClientModal();
            }, 100);
        });
        
        $('#buyModal').modal('hide');
    }

});
var app = app || {};

app.Transaction = Backbone.Model.extend({
    defaults: {
        carMake: '',
        carModel: '',
        carColor: '',
        carPrice: 0,
        carImage: '',
        clientName: '',
        clientAddress: '',
        clientCard: '',
        purchaseDate: '',
        transactionId: ''
    }
});
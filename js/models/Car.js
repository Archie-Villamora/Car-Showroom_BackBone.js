var app = app || {};

app.Car = Backbone.Model.extend({
    defaults: {
        make: '',
        model: '',
        price: 0,
        image: '',
        color: '',
        quantity: 1
    }
});
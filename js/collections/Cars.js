var app = app || {};

app.Cars = Backbone.Collection.extend({
    model: app.Car,
    localStorage: new Backbone.LocalStorage('cars-backbone')
});
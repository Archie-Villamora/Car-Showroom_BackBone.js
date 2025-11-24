var app = app || {};

app.Clients = Backbone.Collection.extend({
    model: app.Client,
    localStorage: new Backbone.LocalStorage('clients-backbone')
});
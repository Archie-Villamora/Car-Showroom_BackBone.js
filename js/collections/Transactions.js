var app = app || {};

app.Transactions = Backbone.Collection.extend({
    model: app.Transaction,
    localStorage: new Backbone.LocalStorage('transactions-backbone')
});
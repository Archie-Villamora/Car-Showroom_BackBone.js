var app = app || {};

app.Client = Backbone.Model.extend({
    defaults: {
        name: '',
        address: '',
        cardDetails: ''
    }
});
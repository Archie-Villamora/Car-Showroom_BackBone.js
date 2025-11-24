var app = app || {};

app.CarView = Backbone.View.extend({
    tagName: 'div',

    template: _.template($('#car-item-template').html()),

    events: {
        'click .btn-delete': 'deleteCar',
        'click .btn-edit': 'editCar',
        'click .btn-buy': 'buyCar'
    },

    initialize: function() {
        this.listenTo(this.model, 'change', this.render);
        this.listenTo(this.model, 'destroy', this.remove);
    },

    render: function() {
        var carData = this.model.toJSON();
        
        // Calculate how many cars have the same model
        var currentModel = this.model.get('model');
        var modelCount = app.cars.filter(function(car) {
            return car.get('model') === currentModel;
        }).length;
        
        carData.modelCount = modelCount;
        
        this.$el.html(this.template(carData));
        return this;
    },

    deleteCar: function() {
        if(confirm('Are you sure you want to delete this car?')) {
            this.model.destroy();
        }
    },

    editCar: function() {
        app.appView.openCarModal(this.model);
    },

    buyCar: function() {
        app.appView.openBuyModal(this.model);
    }
});
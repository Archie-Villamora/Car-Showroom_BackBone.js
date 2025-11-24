var app = app || {};

app.CarListView = Backbone.View.extend({
    template: _.template($('#showroom-template').html()),

    events: {
        'click #btn-add-car': 'addNewCar'
    },

    initialize: function() {
        this.listenTo(app.cars, 'add', this.onCarChange);
        this.listenTo(app.cars, 'remove', this.onCarChange);
        this.listenTo(app.cars, 'reset', this.addAll);
    },

    render: function() {
        this.$el.html(this.template());
        this.addAll();
        return this;
    },

    addOne: function(car) {
        var view = new app.CarView({ model: car });
        this.$('#car-list').append(view.render().el);
    },

    addAll: function() {
        this.$('#car-list').empty();
        app.cars.each(this.addOne, this);
    },
    
    onCarChange: function(car) {
        this.addAll();
    },

    addNewCar: function() {
        app.appView.openCarModal();
    }
});
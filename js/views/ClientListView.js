var app = app || {};

app.ClientListView = Backbone.View.extend({
    template: _.template($('#clients-template').html()),

    events: {
        'click #btn-add-client': 'addNewClient'
    },

    initialize: function() {
        this.listenTo(app.clients, 'add', this.addOne);
        this.listenTo(app.clients, 'reset', this.addAll);
    },

    render: function() {
        this.$el.html(this.template());
        this.addAll();
        return this;
    },

    addOne: function(client) {
        var view = new app.ClientView({ model: client });
        this.$('#client-list').append(view.render().el);
    },

    addAll: function() {
        this.$('#client-list').empty();
        app.clients.each(this.addOne, this);
    },

    addNewClient: function() {
        app.appView.openClientModal();
    }
});
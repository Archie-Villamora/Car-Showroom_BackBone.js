var app = app || {};

app.ClientView = Backbone.View.extend({
    tagName: 'tr',

    template: _.template($('#client-item-template').html()),

    events: {
        'click .btn-delete-client': 'deleteClient',
        'click .btn-edit-client': 'editClient'
    },

    initialize: function() {
        this.listenTo(this.model, 'change', this.render);
        this.listenTo(this.model, 'destroy', this.remove);
    },

    render: function() {
        this.$el.html(this.template(this.model.toJSON()));
        return this;
    },

    deleteClient: function() {
        if(confirm('Are you sure you want to delete this client?')) {
            this.model.destroy();
        }
    },

    editClient: function() {
        app.appView.openClientModal(this.model);
    }
});